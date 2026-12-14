import {
  assertAttributesOrArgs,
  getFile,
  getProgram,
  getTagTemplate,
  importDefault,
  importNamed,
  loadFileForTag,
} from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import { isEventHandler } from "../../../common/helpers";
import { ReservedId } from "../../../common/types";
import { assertNoNativeAttrTags } from "../../util/assert";
import { type Binding, BindingType, reserveId } from "../../util/bindings";
import { setTagContentDerives } from "../../util/content-derives";
import {
  getKinds,
  getValueKind,
  isConfident,
  KIND_STRING,
} from "../../util/evaluate";
import {
  generateUidIdentifier,
  getUnusedParamIdentifier,
} from "../../util/generate-uid";
import { getAccessorPrefix } from "../../util/get-accessor-enums";
import { getTagNameHint } from "../../util/get-tag-name";
import { isEventOrChangeHandler } from "../../util/is-event-or-change-handler";
import {
  knownTagAnalyze,
  knownTagTranslateDOM,
  knownTagTranslateHTML,
  setTagAttrDerives,
} from "../../util/known-tag";
import { isOptimize, isOutputHTML, isPatch } from "../../util/marko-config";
import { buildRegistration } from "../../util/module-registrations";
import { analyzeAttributeTags } from "../../util/nested-attribute-tags";
import { concat, type Opt, toArray } from "../../util/optional";
import {
  getReadSources,
  getReturnedContent,
  keepsSeededMarker,
  linkHolePatcher,
  fillsHole,
  onReasonsSettled,
} from "../../util/patch/decisions";
import { nextIdSite } from "../../util/patch/id-sites";
import {
  patchFillsSection,
  recordStructuralParams,
} from "../../util/patch/structure";
import {
  getExprRootGroupArgs,
  getRendererGroupArgs,
  guardClientTagName,
} from "../../util/patch/writers";
import {
  addAlwaysReason,
  addReasonExprs,
  getSourcesForExpr,
} from "../../util/reasons";
import {
  getAllTagReferenceNodes,
  isTagVarUsed,
  mergeReferences,
  onFinalizeReferences,
  trackParamsReferences,
  trackVarReferences,
  getReferencedBindings,
} from "../../util/references";
import { replaceWithStatements } from "../../util/replace-with-statements";
import {
  absentArg,
  callRuntime,
  getCompatRuntimeFile,
  importRuntimeFeature,
  linkRuntimeFeature,
} from "../../util/runtime";
import {
  getPrefixedScopeAccessor,
  getScopeAccessorLiteral,
  getScopeOffsetAccessorLiteral,
} from "../../util/scope-accessor";
import { getScopeExpression } from "../../util/scope-read";
import { getSectionRendererIdentifier } from "../../util/section-renderer";
import {
  ensureSection,
  ensureBodySection,
  getScopeIdIdentifier,
  getSection,
  getSectionForBody,
  mayMergeWithText,
  removeDroppedContent,
  type Section,
  StructureKind,
} from "../../util/sections";
import { namesRegisteredTemplates } from "../../util/shell";
import {
  addValue,
  getResumeRegistryId,
  getSignal,
  initValue,
  type Signal,
  writeHTMLResumeStatements,
} from "../../util/signals";
import { ensureSlot } from "../../util/slots";
import {
  createOutputFlag,
  createOutputMap,
  createOutputSet,
} from "../../util/state";
import * as structure from "../../util/structure";
import { isControllableAttr } from "../../util/tag-facts";
import {
  getTagRelativePath,
  TagNameType,
  tagNotFoundError,
} from "../../util/tag-name-type";
import { propsToExpression, translateAttrs } from "../../util/translate-attrs";
import translateVar, {
  buildVarChange,
  isTagVarAssigned,
} from "../../util/translate-var";
import type { TemplateVisitor } from "../../util/visitors";
import { getMarkerGuard, getWriteReason } from "../../util/write-guard";
import * as writer from "../../util/writer";
import * as ClassHydration from "./constants/class-hydration";

// Keys of the statements a program adds once: a Class-API interop registration
// is keyed by its shared renderer, however many tags reference it.
const addedStatementKeys = createOutputSet<string>();
// This output renders a Class API tag, so it loads the compat runtime first.
export const compat = createOutputFlag();
const compatBoundaryCalls = createOutputMap<string, t.CallExpression>();
function pushStatementOnce(key: string, statement: t.Statement) {
  if (!addedStatementKeys.add(key)) return false;
  getProgram().node.body.push(statement);
  return true;
}

type ClassHydration = ClassHydration.Value;

declare module "@marko/compiler" {
  export interface MarkoMeta {
    classHydration?: ClassHydration;
    hasComponentBrowser?: boolean;
  }
}

declare module "@marko/compiler/dist/types" {
  export interface MarkoTagExtra {
    defineBodySection?: Section;
    returnBinding?: Binding;
  }
}

export default {
  analyze: {
    enter(tag) {
      if (tag.node.extra?.tagNameUnresolved) throw tagNotFoundError(tag);

      assertAttributesOrArgs(tag);
      const { node } = tag;
      if (node.extra!.tagNameType === TagNameType.NativeTag) {
        assertNoNativeAttrTags(tag);
      }
      // A class API template fails its own patch compile (`isTagsAPI`), so
      // only a legacy taglib `renderer` reaches here.
      if (node.extra!.featureType === "class" && isPatch()) {
        throw tag
          .get("name")
          .buildCodeFrameError(
            `The Marko 5 (class API) tag \`${getTagNameHint(node)}\` cannot render with the experimental \`patches\` option, which compiles the tags API only. Migrate it to the tags API, stop rendering it, or turn \`patches\` off.`,
          );
      }
      if (node.var && node.extra!.featureType === "class") {
        throw tag
          .get("var")
          .buildCodeFrameError(
            `The Marko 5 (class API) tag \`${getTagNameHint(node)}\` cannot [\`<return>\`](https://markojs.com/docs/reference/core-tag#return) a value, so it does not support a [tag variable](https://markojs.com/docs/reference/language#tag-variables). Remove the variable, or migrate the tag to the tags API.`,
          );
      }
      const definedBodySection = node.extra?.defineBodySection;
      if (definedBodySection) {
        knownTagAnalyze(tag, definedBodySection);

        structure.child(tag, getTagNameHint(tag.node), {
          kind: StructureKind.SectionRef,
          section: definedBodySection,
        });

        return;
      }

      analyzeAttributeTags(tag);

      const tagSection = ensureSection(tag);
      const inputNodes = getAllTagReferenceNodes(node);
      // The tag reads as one; what its name reads is not handed to it as an input.
      (node.name.extra ??= {}).tagName = node.extra ??= {};
      const tagExtra = mergeReferences(tagSection, node, [
        node.name,
        ...inputNodes,
      ]);
      tagExtra.textBefore = mayMergeWithText(tag, true);
      // Name-only tags are left out: flagging them registers sibling attr-tag
      // props through `for` items, so a bare function as the name stays unregistered.
      if (inputNodes.length) tagExtra.retained = true;
      if (node.name.type !== "StringLiteral") tagExtra.rendersContent = true;
      const tagBody = tag.get("body");
      const hasVar = !!tag.node.var;
      const usesVar = isTagVarUsed(tag);
      let isInteractive = usesVar;
      for (const attr of node.attributes) {
        if (t.isMarkoSpreadAttribute(attr)) {
          isInteractive = true;
        } else if (isEventOrChangeHandler(attr.name)) {
          isInteractive = true;
          // It may resolve to an element, which retains a change handler.
          if (!isEventHandler(attr.name)) {
            (attr.value.extra ??= {}).retained = true;
          }
        }
      }
      if (isInteractive) getProgram().node.extra.isInteractive = true;
      const nodeBinding = (tagExtra.nodeBinding = structure.markerNode(
        tag,
        tagSection,
      ));
      // The dynamic tag entry applies without this template's dom module.
      linkHolePatcher(tagSection, tagExtra, "patches/dynamic-tag");

      if (hasVar) {
        tagSection.hasReturnedVar = true;
        const binding = trackVarReferences(tag, BindingType.derived)!;
        if (tagExtra.tagNameTemplates) tagExtra.returnBinding = binding;
        binding.returnedBy = {
          scope: nodeBinding,
          exprs: { value: tagExtra },
        };
        reserveId(nodeBinding, ReservedId.ScopeOffset);
      }

      const bodySection = ensureBodySection(tagBody);
      // The body depends on the whole tag, as a branch body on its condition.
      if (bodySection) bodySection.branchExpr = tagExtra;
      // Known templates receive the attributes and the body as their input, as
      // from a known tag; arguments call them positionally, with no input.
      if (tagExtra.tagNameTemplates && !node.arguments) {
        let inputBindings: Opt<Binding>;
        // Each template is listed once and its input binding is its own
        // program's, so the bindings neither repeat nor sort.
        for (const { paramsTree } of tagExtra.tagNameTemplates) {
          const inputTree = paramsTree?.properties?.[0];
          if (inputTree) {
            inputBindings = concat(inputBindings, inputTree.binding);
            setTagAttrDerives(node, inputTree);
          }
        }
        // Every attribute merged into the tag's expression, so the tag is
        // the value any prop those templates read.
        if (bodySection) {
          setTagContentDerives(tag, inputBindings, { value: tagExtra });
        }
      }
      trackParamsReferences(tagBody, BindingType.param);
      if (usesVar) addAlwaysReason(nodeBinding);
      addReasonExprs(ensureSlot(nodeBinding), tagExtra);

      if (
        !hasVar &&
        !node.arguments &&
        !node.attributes.length &&
        !node.body.body.length &&
        !tagExtra.attrTagLookup
      ) {
        tagExtra.nameOnly = true;
      }

      if (isPatch()) {
        // A string name can render a form unless it folds to another tag.
        const name = getValueKind(node.name, tag.get("name"));
        if (
          getKinds(name) & KIND_STRING &&
          !(isConfident(name) && name.computed !== "form")
        ) {
          linkRuntimeFeature("patches/form-reset");
        }
        // A patch can fill a write into a tag parameter even when the
        // template's DOM module never loads.
        if (node.name.type !== "StringLiteral" && inputNodes.length) {
          linkRuntimeFeature("patches/marked-write");
        }
        // The params the tag derives from are structural, as a branch's are.
        onFinalizeReferences(() => {
          recordStructuralParams(getSourcesForExpr(tagExtra));
        });
        onReasonsSettled(() => {
          if (tagExtra.passesFilledFn && name.templates) {
            linkRuntimeFeature("patches/marked-bind");
          }
          // A tag named by client state gets its child entry from setup.
          if (keepsSeededMarker(tagSection, tagExtra)) {
            linkRuntimeFeature("patches/setup-child");
          }
        });
      }
      // A class API tag without a tags template renders only through the
      // interop: dom output renders nothing at its marker, nor its body.
      if (
        bodySection &&
        tagExtra.featureType === "class" &&
        !getTagTemplate(tag)
      ) {
        bodySection.structure = null;
      }
    },
  },
  translate: {
    enter(tag) {
      const tagExtra = tag.node.extra;
      if (
        tagExtra?.featureType === "class" &&
        !isOutputHTML() &&
        !getTagTemplate(tag)
      ) {
        replaceWithStatements(tag);
        return;
      }

      removeDroppedContent(tag);
      if (isOutputHTML()) {
        writer.flushBefore(tag);
      }
    },
    exit(tag) {
      const { node } = tag;
      const tagSection = getSection(tag);
      const definedBodySection = node.extra?.defineBodySection;
      if (definedBodySection) {
        if (isOutputHTML()) {
          knownTagTranslateHTML(
            tag,
            t.memberExpression(tag.node.name, t.identifier("content")),
          );
        } else {
          const directContentNames =
            getProgram().node.extra.exportNames!.directContent;
          knownTagTranslateDOM(
            tag,
            (binding, preferredName, directContent) => {
              const directName =
                directContent && directContentNames.get(binding);
              return directName
                ? t.identifier(directName)
                : getSignal(definedBodySection, binding, preferredName)
                    .identifier;
            },
            () => getSignal(definedBodySection, undefined).identifier,
          );

          replaceWithStatements(tag);
        }

        return;
      }

      const tagExtra = node.extra!;
      const nodeBinding = tagExtra.nodeBinding!;
      const isClassAPI = tagExtra.featureType === "class";
      const markerReason = getWriteReason(nodeBinding);
      let tagExpression = node.name;

      if (isClassAPI) {
        const classTagTemplate = getTagTemplate(tag);
        const classFile = classTagTemplate ? loadFileForTag(tag)! : undefined;
        const classHydration = classFile?.metadata.marko.classHydration;

        // An optimized DOM page entry does not need inert Class API children that
        // have no Tags-side update path; SSR already produced their DOM.
        if (
          !isOutputHTML() &&
          isOptimize() &&
          classTagTemplate &&
          !markerReason &&
          !classHydration
        ) {
          replaceWithStatements(tag);
          return;
        }

        compat.enable();

        if (t.isStringLiteral(tagExpression)) {
          tagExpression = importDefault(
            getFile(),
            getTagRelativePath(tag),
            tagExpression.value,
          );
        }

        // This is the interop layer leaking into the translator
        // We use the dynamic tag when a custom tag from the class runtime is used

        if (classTagTemplate) {
          // The `"preserve"` mode below is matched by beginComponent
          // (`___forceBoundary === "preserve"`) to emit a split component.
          const preserveBoundary =
            !markerReason &&
            (classHydration === ClassHydration.Descendant ||
              (classHydration === ClassHydration.Self &&
                !!classFile?.metadata.marko.hasComponentBrowser));
          const classId = classFile!.metadata.marko.id;
          const registration = isOutputHTML()
            ? t.callExpression(
                importNamed(getFile(), getCompatRuntimeFile(), "s"),
                [
                  t.stringLiteral(classId),
                  t.identifier((tagExpression as t.Identifier).name),
                  ...(preserveBoundary ? [t.stringLiteral("preserve")] : []),
                ],
              )
            : undefined;
          if (isOutputHTML() ? markerReason || classHydration : markerReason) {
            const pushed = pushStatementOnce(
              classId,
              registration
                ? t.markoScriptlet([t.expressionStatement(registration)], true)
                : buildRegistration(
                    (tagExpression as t.Identifier).name,
                    classId,
                  ),
            );
            if (pushed && registration) {
              compatBoundaryCalls.set(classId, registration);
            }
          }

          // The registration is per renderer but the mode is per call site, so one
          // that cannot preserve drops it for the rest; preserving measured larger.
          if (!preserveBoundary) {
            const emitted = compatBoundaryCalls.get(classId);
            if (emitted) emitted.arguments.length = 2;
          }
        } else {
          const rendererName = (tagExpression as t.Identifier).name;
          pushStatementOnce(
            rendererName,
            t.markoScriptlet(
              [
                t.expressionStatement(
                  t.assignmentExpression(
                    "??=",
                    t.memberExpression(
                      t.identifier(rendererName),
                      t.identifier("_"),
                    ),
                    t.identifier(rendererName),
                  ),
                ),
              ],
              true,
            ),
          );
        }
      } else if (t.isStringLiteral(tagExpression)) {
        tagExpression = importDefault(
          getFile(),
          getTagRelativePath(tag),
          tagExpression.value,
        );
      }

      const { properties, statements, contentProp } = translateAttrs(
        tag,
        undefined,
        undefined,
        isClassAPI ? "renderBody" : "content",
      );
      const args: (t.Expression | t.SpreadElement)[] = [];

      if (node.arguments) {
        args.push(...node.arguments);

        if (properties.length) {
          args.push(propsToExpression(properties));
        }
      } else {
        if (contentProp) {
          properties.splice(properties.indexOf(contentProp), 1);
        }
        args.push(propsToExpression(properties));
      }

      // A returned shell can fill the variable even when the call
      // has no entry of its own.
      const fillsVar =
        node.var &&
        patchFillsSection(tagSection) &&
        (fillsHole(tagSection, tagExtra) ||
          getReturnedContent(getReadSources(tagExtra)));
      const argsOrInput = node.arguments
        ? t.arrayExpression(args)
        : (args[0] as t.Expression);
      if (isOutputHTML()) {
        writeHTMLResumeStatements(tag);
        const markerGuard = getMarkerGuard(nodeBinding);
        // For a debug build's check that the tag it renders is not lazy.
        const debugTagVar = !isOptimize() && node.var && t.numericLiteral(1);
        // The resumed variable's id: `_var` wires it, a patch entry fills it.
        const varId =
          node.var &&
          isTagVarResumed(tag) &&
          getResumeRegistryId(tagSection, node.var.extra?.binding, "var");
        // A patched tag writes its entry from what it renders (the entry ships
        // no statically empty input) and marks its branch whatever its reason.
        const emptyInput =
          !node.arguments &&
          argsOrInput.type === "ObjectExpression" &&
          !argsOrInput.properties.length;
        let patched = 0;
        let groupArgs: t.Expression[] = [];
        let rendererArgs: t.Expression[] = [];
        let createdOnly: t.NumericLiteral | undefined;
        if (fillsHole(tagSection, tag.node.extra)) {
          groupArgs = getExprRootGroupArgs(tagSection, tagExtra);
          // A renderer the name hands unchanged pairs while its input changes.
          if (groupArgs.length) {
            rendererArgs = getRendererGroupArgs(
              tagSection,
              tagExtra,
              groupArgs,
            );
          }
          createdOnly = keepsSeededMarker(tagSection, tagExtra)
            ? t.numericLiteral(1)
            : absentArg(0);
          patched =
            (emptyInput ? 2 : 1) |
            (namesRegisteredTemplates(tagSection, tagExtra) ? 4 : 0);
        }
        const tagVarArg =
          fillsVar && varId ? t.stringLiteral(varId) : debugTagVar;
        const scopeIdArg = getScopeIdIdentifier(tagSection);
        const accessorArg = getScopeAccessorLiteral(nodeBinding);
        // Fallback content for a null or string renderer, as the DOM passes.
        const contentArg = contentProp ? contentProp.value : absentArg(0);
        const inputIsArgs = node.arguments ? t.numericLiteral(1) : absentArg(0);
        const markerArg = markerGuard || absentArg(1);
        let dynamicTagExpr: t.Expression;
        if (isPatch()) {
          // `patched` (its flags, with the call site an `<id>` names above
          // them) follows the input: the order a patch build's calls are smallest in.
          patched |= nextIdSite() << 3;
          const branches = tagExtra.clientBranchContents;
          const clientBranchIds =
            branches && toArray(branches, getContentIdLiteral);
          dynamicTagExpr = callRuntime(
            "_dynamic_tag",
            scopeIdArg,
            accessorArg,
            guardClientTagName(tagExpression),
            argsOrInput,
            patched ? t.numericLiteral(patched) : absentArg(0),
            contentArg,
            inputIsArgs,
            markerArg,
            groupArgs[0],
            groupArgs[1],
            createdOnly,
            rendererArgs[0],
            rendererArgs[1] || (!rendererArgs[0] && absentArg(0)),
            tagVarArg || (clientBranchIds && absentArg(0)),
            clientBranchIds &&
              (clientBranchIds.length === 1
                ? clientBranchIds[0]
                : t.arrayExpression(clientBranchIds)),
          );
        } else {
          dynamicTagExpr = callRuntime(
            "_dynamic_tag",
            scopeIdArg,
            accessorArg,
            tagExpression,
            argsOrInput,
            contentArg,
            inputIsArgs,
            markerArg,
            tagVarArg,
          );
        }

        if (varId) {
          const dynamicScopeIdentifier = generateUidIdentifier(
            tag.get("name").toString() + "_scope",
          );
          const mutatesTagVar = isTagVarAssigned(tag);
          statements.push(
            t.variableDeclaration("const", [
              t.variableDeclarator(
                dynamicScopeIdentifier,
                callRuntime("_peek_scope_id"),
              ),
            ]),
          );
          translateVar(tag, dynamicTagExpr, "let", statements);
          statements.push(
            t.expressionStatement(
              callRuntime(
                "_var",
                getScopeIdIdentifier(tagSection),
                getScopeOffsetAccessorLiteral(nodeBinding),
                dynamicScopeIdentifier,
                t.stringLiteral(varId),
                mutatesTagVar
                  ? getScopeAccessorLiteral(nodeBinding)
                  : undefined,
              ),
            ),
          );
        } else if (node.var) {
          translateVar(tag, dynamicTagExpr, "let", statements);
        } else {
          statements.push(t.expressionStatement(dynamicTagExpr));
        }

        replaceWithStatements(tag, statements);
      } else {
        const bodySection = getSectionForBody(tag.get("body"));
        const signal = getSignal(tagSection, nodeBinding, "dynamicTag");
        let tagVarSignal: Signal | undefined;
        // Only a read or assigned variable resumes the scope offset its
        // branch's renders run before.
        if (tag.node.var && isTagVarResumed(tag)) {
          const varBinding = tag.node.var.extra!.binding!;
          tagVarSignal = initValue(varBinding);
          // A patch writes the variable's value by its resume id.
          tagVarSignal.register = fillsVar ? "fill" : true;
          tagVarSignal.referenced = true;
          tagVarSignal.buildAssignment = (valueSection, value) =>
            buildVarChange(
              t.memberExpression(
                getScopeExpression(tagVarSignal!.section, valueSection),
                t.stringLiteral(
                  getPrefixedScopeAccessor(
                    nodeBinding,
                    getAccessorPrefix().BranchScopes,
                  ),
                ),
                true,
              ),
              value,
              varBinding,
            );
        }

        signal.build = () => {
          return callRuntime(
            "_dynamic_tag",
            getScopeAccessorLiteral(nodeBinding, true),
            bodySection && getSectionRendererIdentifier(bodySection),
            tagVarSignal
              ? t.arrowFunctionExpression(
                  [getUnusedParamIdentifier()],
                  tagVarSignal.identifier,
                )
              : undefined,
            node.arguments && t.numericLiteral(1),
          );
        };

        // Additional optimized export a known parent calls instead of the
        // general `_dynamic_tag` signal above.
        const directBinding = getReferencedBindings(tagExtra);
        const directName =
          directBinding &&
          !Array.isArray(directBinding) &&
          getProgram().node.extra.exportNames!.directContent.get(directBinding);
        if (directName) {
          getProgram().node.body.push(
            t.exportNamedDeclaration(
              t.variableDeclaration("const", [
                t.variableDeclarator(
                  t.identifier(directName),
                  callRuntime(
                    "_dynamic_tag_content",
                    getScopeAccessorLiteral(nodeBinding, true),
                  ),
                ),
              ]),
            ),
          );
        }

        if (
          args.length &&
          (!t.isObjectExpression(argsOrInput) || argsOrInput.properties.length)
        ) {
          signal.extraArgs = [
            t.arrowFunctionExpression(
              [getUnusedParamIdentifier()],
              statements.length
                ? t.blockStatement(
                    statements.concat(t.returnStatement(argsOrInput)),
                  )
                : argsOrInput,
            ),
          ];
        }

        enableDynamicTagVar(tag);
        if (!isClassAPI) {
          if (mayHaveNativeAttr(tag, isEventOrChangeHandler)) {
            importRuntimeFeature("dynamic-tag-script");
          }
          // The name resolves at run time, so any control kind is possible.
          if (mayHaveNativeAttr(tag, isControllableAttr)) {
            importRuntimeFeature("controllable");
          }
        }
        addValue(tagSection, tagExtra, signal, tagExpression);
        replaceWithStatements(tag);
      }
    },
  },
} satisfies TemplateVisitor<t.MarkoTag>;

// A branch the tag creates runs its renders before the variable's readers; a
// native one binds the element, resuming as a getter over the tag's node visit.
function enableDynamicTagVar(tag: t.NodePath<t.MarkoTag>) {
  if (!tag.node.var || !isTagVarResumed(tag)) return;

  importRuntimeFeature("dynamic-tag-var");

  // A returned or passed on value serializes in another template's scope.
  if (
    tag.node.extra!.tagNameType !== TagNameType.CustomTag &&
    !tag.node.var.extra!.binding!.pruned
  ) {
    const accessor = getScopeAccessorLiteral(
      tag.node.extra!.nodeBinding!,
      true,
    );
    pushStatementOnce(
      `_dynamic_tag_var_resume ${accessor.value}`,
      t.expressionStatement(callRuntime("_dynamic_tag_var_resume", accessor)),
    );
  }
}

// Whether a native element the name may resolve to gets a spread, or an
// attribute `test` accepts.
function mayHaveNativeAttr(
  tag: t.NodePath<t.MarkoTag>,
  test: (name: string) => boolean,
) {
  if (tag.node.extra!.tagNameType === TagNameType.CustomTag) return false;
  for (const attr of tag.node.attributes) {
    if (
      attr.type === "MarkoSpreadAttribute" ||
      (attr.type === "MarkoAttribute" && test(attr.name))
    ) {
      return true;
    }
  }
  return false;
}

// Whether the child's variable is wired back to this tag on resume: only once
// something reads the value, or writes it back through the tag.
function isTagVarResumed(tag: t.NodePath<t.MarkoTag>) {
  return !tag.node.var!.extra!.binding!.pruned || isTagVarAssigned(tag);
}

function getContentIdLiteral(content: Section) {
  return t.stringLiteral(getResumeRegistryId(content, "content"));
}
