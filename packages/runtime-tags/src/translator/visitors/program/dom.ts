import { types as t } from "@marko/compiler";
import { getFile, importDefault } from "@marko/compiler/babel-utils";

import type { Binding } from "../../util/bindings";
import { getUnusedParamIdentifier } from "../../util/generate-uid";
import { addTagVarBindings } from "../../util/known-tag";
import { isPatch } from "../../util/marko-config";
import {
  buildRegistration,
  writeModuleRegistrations,
} from "../../util/module-registrations";
import { forEach } from "../../util/optional";
import {
  callDebugRuntime,
  callRuntime,
  importRuntimeFeature,
} from "../../util/runtime";
import {
  getScopeAccessor,
  getSectionScopesAccessorLiteral,
} from "../../util/scope-accessor";
import { scopeIdentifier } from "../../util/scope-read";
import { isSectionRendererElided } from "../../util/section-renderer";
import {
  forEachSectionReverse,
  getDynamicTagContentClosures,
  getSectionForBody,
  isDynamicClosure,
  isHoistedThrough,
  type Section,
  branchRendererArgs,
} from "../../util/sections";
import {
  addStatement,
  buildSignalFn,
  getResumeRegistryId,
  getSignal,
  initValue,
  signalHasWork,
  trimEmptyArgs,
  writeRegisteredFns,
  writeSignals,
} from "../../util/signals";
import {
  getSectionMeta,
  trimTrailingExits,
  writeStructureExports,
} from "../../util/structure";
import { toPropertyName } from "../../util/to-property-name";
import type { TemplateVisitor } from "../../util/visitors";
import { isGlobalOnlyRead } from "../../util/write-guard";

export default {
  translate: {
    enter(program) {
      // A page that loads this module takes the features analyze linked
      // from it rather than from its entry.
      if (program.node.extra.runtimeFeatures)
        for (const feature of program.node.extra.runtimeFeatures) {
          importRuntimeFeature(feature);
        }
      const section = getSectionForBody(program)!;
      forEachSectionReverse((childSection) => {
        if (childSection !== section) {
          forEach(childSection.referencedClosures, (closure) => {
            const closureSignal = getSignal(childSection, closure);
            if (signalHasWork(closureSignal)) {
              const invocation = t.expressionStatement(
                t.callExpression(
                  isDynamicClosure(childSection, closure)
                    ? closureSignal.identifier
                    : t.memberExpression(
                        closureSignal.identifier,
                        t.identifier("_"),
                      ),
                  [scopeIdentifier],
                ),
              );
              addStatement("render", childSection, undefined, invocation);
            }
          });
        }
      });
    },
    exit(program) {
      forEachSectionReverse(getSectionMeta);

      const section = getSectionForBody(program)!;
      const exportNames = program.node.extra.exportNames!;
      const templateIdentifier = t.identifier(exportNames.template);
      const walksIdentifier = t.identifier(exportNames.walks);
      const setupIdentifier = t.identifier(exportNames.setup);
      const inputBinding = program.node.params![0].extra?.binding;
      const programInputSignal =
        inputBinding && !inputBinding.pruned
          ? initValue(inputBinding)
          : undefined;
      const styleFile = program.node.extra.styleFile;
      if (styleFile) {
        importDefault(getFile(), styleFile);
      }

      forEachSectionReverse((childSection) => {
        if (childSection !== section) {
          const tagParamsSignal =
            childSection.params && initValue(childSection.params);
          forEach(childSection.localClosures, skipClosureBuild);
          const tagParamsIdentifier =
            tagParamsSignal && signalHasWork(tagParamsSignal)
              ? tagParamsSignal.identifier
              : undefined;
          const meta = getSectionMeta(childSection);
          const { writes } = meta;
          // Reaches the runtime through `_content`, which strips these.
          const walks = trimTrailingExits(meta.walks);
          addTagVarBindings(childSection);
          const setupIdentifier = writeSignals(childSection);

          if (!isSectionRendererElided(childSection)) {
            if (childSection.branch) {
              branchRendererArgs.set(childSection, [
                writes,
                walks,
                setupIdentifier,
                tagParamsIdentifier,
              ]);
            } else {
              // Content only a changed `$global` key reads registers by reference, as a function does:
              // the pure `_content`, which the code creating it keeps.
              const registerReason =
                !isGlobalOnlyRead(childSection, childSection.rendererReason) &&
                childSection.rendererReason;
              const registryId = getResumeRegistryId(childSection, "content");
              const objProps: t.ObjectExpression["properties"] = [];
              forEach(childSection.localClosures, (closure) => {
                const closureSignal = getSignal(childSection, closure);
                const key = toPropertyName(getScopeAccessor(closure, true));
                if (signalHasWork(closureSignal)) {
                  const expr = buildSignalFn(closureSignal);
                  // The signal is inlined here, after its section's signals
                  // were written, so what it declares is written with it.
                  if (closureSignal.prependStatements) {
                    program.node.body.push(...closureSignal.prependStatements);
                  }
                  if (t.isFunction(expr) && t.isBlockStatement(expr.body)) {
                    objProps.push(
                      t.objectMethod("method", key, expr.params, expr.body),
                    );
                  } else {
                    objProps.push(t.objectProperty(key, expr));
                  }
                }
              });

              // Resume calls the registered wrapper with the loop's values.
              const registerWrapper = !!(registerReason && objProps.length);
              const registerClosures =
                !!registerReason &&
                !!getDynamicTagContentClosures(childSection);
              let renderer: t.Expression = callRuntime(
                // Content no statement below registers keeps itself registered:
                // `_content_resume` is `_content` off the pure list.
                registerReason && !registerWrapper && !registerClosures
                  ? "_content_resume"
                  : "_content",
                t.stringLiteral(registryId),
                ...trimEmptyArgs([
                  writes,
                  walks,
                  ...markReturn(
                    childSection,
                    setupIdentifier,
                    tagParamsIdentifier,
                  ),
                  isHoistedThrough(childSection)
                    ? getSectionScopesAccessorLiteral(childSection)
                    : undefined,
                ]),
              );

              // A flush binds registered content by id (a loop's values ride along).
              if (registerReason && isPatch()) {
                importRuntimeFeature("patches/bind");
              }

              if (objProps.length) {
                renderer = callRuntime(
                  "_content_closures",
                  renderer,
                  t.objectExpression(objProps),
                );
              }

              program.node.body.push(
                t.variableDeclaration("const", [
                  t.variableDeclarator(
                    t.identifier(childSection.name),
                    renderer,
                  ),
                ]),
              );

              if (registerClosures) {
                // Registered with the closures its registration carries, after
                // any loop values it passes on to the wrapper above.
                program.node.body.push(
                  t.expressionStatement(
                    callRuntime(
                      "_content_closures_resume",
                      t.identifier(childSection.name),
                      registerWrapper && t.numericLiteral(1),
                    ),
                  ),
                );
              } else if (registerWrapper) {
                program.node.body.push(
                  buildRegistration(childSection.name, registryId),
                );
              }
            }
          }
        }
      });

      addTagVarBindings(section);
      const setupWritten = !!writeSignals(section);
      writeRegisteredFns();

      // Parents skip calling this setup export when analysis found no setup work.
      if (setupWritten && !section.hasSetupWork) {
        throw program.buildCodeFrameError(
          "Marko internal error: analysis found no setup work for a section whose translation produced setup statements. Please open an issue with a reproduction.",
        );
      }

      if (!setupWritten) {
        program.node.body.unshift(
          t.exportNamedDeclaration(
            t.variableDeclaration("const", [
              t.variableDeclarator(setupIdentifier, emptySetup()),
            ]),
          ),
        );
      }

      writeStructureExports(program);
      writeModuleRegistrations(program);

      program.node.body.push(
        t.exportDefaultDeclaration(
          callRuntime(
            "_template",
            t.stringLiteral(getFile().metadata.marko.id),
            ...trimEmptyArgs([
              templateIdentifier,
              walksIdentifier,
              ...markReturn(
                section,
                section.hasSetupWork ? setupIdentifier : undefined,
                programInputSignal?.identifier,
              ),
            ]),
          ),
        ),
      );
    },
  },
} satisfies TemplateVisitor<t.Program>;

// A debug build marks content with a `<return>` on its setup, else its params,
// else an empty setup, to check a dynamic tag's variable over it.
function markReturn(
  section: Section,
  setup: t.Expression | undefined,
  params: t.Expression | undefined,
) {
  return section.returnValueExpr
    ? setup || !params
      ? [
          callDebugRuntime("_debug_return_setup", setup || emptySetup()) ||
            setup,
          params,
        ]
      : [setup, callDebugRuntime("_debug_return_setup", params) || params]
    : [setup, params];
}

function emptySetup() {
  return t.arrowFunctionExpression(
    [getUnusedParamIdentifier()],
    t.blockStatement([]),
  );
}

// Inlined into `_content_closures`, not written on its own.
function skipClosureBuild(closure: Binding) {
  initValue(closure).build = undefined;
}
