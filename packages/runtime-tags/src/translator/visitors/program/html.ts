import { getFile, getProgram } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import { BindingType } from "../../util/bindings";
import {
  generateUidIdentifier,
  ensureSharedUid,
  hasSharedUid,
} from "../../util/generate-uid";
import isStatic from "../../util/is-static";
import { getMarkoOpts, isPatch } from "../../util/marko-config";
import { writeModuleRegistrations } from "../../util/module-registrations";
import { first, forEach } from "../../util/optional";
import { getPatchFillBindings, patchCreates } from "../../util/patch/refresh";
import { getReadReplacement } from "../../util/read-replacement";
import { getSourcesForExpr } from "../../util/reasons";
import { callRuntime, importRuntime } from "../../util/runtime";
import {
  forEachSection,
  getScopeIdIdentifier,
  getSection,
  isOptionalBranch,
  type Section,
  sectionUtil,
} from "../../util/sections";
import {
  buildShell,
  buildShellMarker,
  buildShellSetup,
  getShells,
  getShellSetup,
} from "../../util/shell";
import {
  addWriteScopeBuilder,
  getBindingGetterIdentifier,
  htmlSectionStatements,
  getResumeRegistryId,
  replaceRegisteredFunctionNode,
  writeHTMLResumeStatements,
  writeRegisteredFns,
  writeSlot,
} from "../../util/signals";
import { findSectionSlot, SlotKind } from "../../util/slots";
import { getSectionMeta, writeStructureExports } from "../../util/structure";
import { toObjectProperty } from "../../util/to-property-name";
import { traverseReplace } from "../../util/traverse";
import type { TemplateVisitor } from "../../util/visitors";
import { getScopeReasonStatement } from "../../util/write-guard";

export default {
  translate: {
    enter() {
      const sectionDynamicSubscribers = new Set<Section>();
      forEachSection((section) => {
        forEach(section.bindings, (binding) => {
          if (!binding.getters) return;
          for (const [getterSection, hasReference] of binding.getters) {
            if (hasReference) {
              htmlSectionStatements.push(
                getterSection,
                t.variableDeclaration("const", [
                  sectionUtil.has(binding.hoists, getterSection)
                    ? t.variableDeclarator(
                        getBindingGetterIdentifier(binding, getterSection),
                        callRuntime(
                          "_hoist",
                          getScopeIdIdentifier(getterSection),
                          t.stringLiteral(
                            getResumeRegistryId(
                              getterSection,
                              binding,
                              "hoist",
                            ),
                          ),
                        ),
                      )
                    : t.variableDeclarator(
                        t.identifier(binding.originalName!),
                        callRuntime(
                          "_el",
                          getScopeIdIdentifier(section),
                          t.stringLiteral(
                            getResumeRegistryId(section, binding),
                          ),
                        ),
                      ),
                ]),
              );
            }
          }
        });

        forEach(section.hoisted, (binding) => {
          const highestHoistSection = first(binding.hoists!);
          let currentSection = section;
          while (currentSection !== highestHoistSection) {
            const parentSection = currentSection.parent!;
            if (
              !isOptionalBranch(currentSection) &&
              !sectionDynamicSubscribers.has(currentSection)
            ) {
              const subscribersIdentifier = generateUidIdentifier(
                `${currentSection.name}__subscribers`,
              );

              sectionDynamicSubscribers.add(currentSection);

              htmlSectionStatements.push(
                parentSection,
                t.variableDeclaration("const", [
                  t.variableDeclarator(
                    subscribersIdentifier,
                    t.newExpression(t.identifier("Set"), []),
                  ),
                ]),
              );

              addWriteScopeBuilder(currentSection, (expr) =>
                callRuntime("_subscribe", subscribersIdentifier, expr),
              );
              writeSlot(
                findSectionSlot(currentSection, SlotKind.Scopes, parentSection),
                subscribersIdentifier,
              );
            }
            currentSection = parentSection;
          }
        });
      });
    },
    exit(program) {
      if (program.node.extra.hasGlobalRead) {
        // Declared, not rewritten: `$global` reads already resolve to this
        // binding, and one read keeps deferred callbacks off a stale chunk.
        htmlSectionStatements.push(
          getSection(program),
          t.variableDeclaration("const", [
            t.variableDeclarator(
              t.identifier("$global"),
              callRuntime("$global"),
            ),
          ]),
        );
      }

      writeHTMLResumeStatements(program);
      const section = getSection(program);
      const statics: t.Statement[] = [];
      const renderContent: t.Statement[] = [getScopeReasonStatement(section)];

      for (const child of program.get("body")) {
        if (!isStatic(child)) {
          renderContent.push(child.node);
        } else if (child.isMarkoScriptlet()) {
          statics.push(...child.node.body);
        } else {
          statics.push(child.node);
        }
      }
      program.node.body = statics;

      writeModuleRegistrations(program);

      if (isPatch()) {
        const shells = getShells();
        // Naming the template's parts first lets its shells share them.
        getSectionMeta(section);
        // A caller's shell composes this template's setup ids as it composes
        // its markup and walks.
        program.node.body.push(
          t.exportNamedDeclaration(
            t.variableDeclaration("const", [
              t.variableDeclarator(
                t.identifier(program.node.extra.exportNames!.setup),
                buildShellSetup(getShellSetup(section)),
              ),
            ]),
          ),
        );
        // Branch shells register at server module load so patches can create
        // them without the client bundling conditional content.
        const shellProps: t.ObjectProperty[] = [];
        for (const id in shells) {
          const section = shells[id];
          // A shell's id token is its setup ids; a lone `!` means setup for
          // seeds alone: a root's, or a created scope's.
          const setupIds =
            (!section.parent || patchCreates(section)) &&
            (buildShellMarker(section) ||
              (getPatchFillBindings(section) && " !"));
          shellProps.push(
            toObjectProperty(
              id,
              buildShell(id, section, setupIds || undefined),
            ),
          );
        }
        // The root's shell is always among them.
        program.node.body.push(
          t.expressionStatement(
            callRuntime("_shells", t.objectExpression(shellProps)),
          ),
        );
        // A parent's shell composes this template's markup and walks, exported
        // under the dom module's names once the shells have named their parts.
        writeStructureExports(program);
        forEachSection(registerClientReturn);
      }

      const contentId = hasSharedUid("content") && ensureSharedUid("content");
      const contentFn = t.arrowFunctionExpression(
        [t.identifier("input")],
        t.blockStatement(renderContent),
      );
      traverseReplace(contentFn.body, "body", replaceNode);
      writeRegisteredFns();
      const exportDefault = t.exportDefaultDeclaration(
        callRuntime(
          "_template",
          t.stringLiteral(getFile().metadata.marko.id),
          contentId ? t.identifier(contentId) : contentFn,
          // A non-page template gets a randomized render id ("embed") so several
          // can share a document without colliding; without linkAssets, use a fixed page id.
          program.node.extra.page || !getMarkoOpts().linkAssets
            ? t.numericLiteral(1)
            : undefined,
        ),
      );

      if (contentId) {
        program.node.body.push(
          t.variableDeclaration("const", [
            t.variableDeclarator(t.identifier(contentId), contentFn),
          ]),
          exportDefault,
        );
      } else {
        program.node.body.push(exportDefault);
      }
    },
  },
} satisfies TemplateVisitor<t.Program>;

function replaceNode(node: t.Node, parent?: t.Node) {
  return (
    replaceBindingReadNode(node, parent) || replaceRegisteredFunctionNode(node)
  );
}

function replaceBindingReadNode(node: t.Node, parent?: t.Node) {
  switch (node.type) {
    case "Identifier":
    case "MemberExpression":
    case "OptionalMemberExpression": {
      return getReadReplacement(node, parent);
    }
    case "CallExpression":
    case "OptionalCallExpression": {
      const read = node.callee.extra?.read;
      if (
        read &&
        (read.hoistSection || read.binding.type === BindingType.dom)
      ) {
        return t.callExpression(
          t.arrowFunctionExpression(
            [t.cloneNode(node.callee as t.Identifier)],
            node,
          ),
          [
            importRuntime(
              read.binding.type === BindingType.dom
                ? "_el_read_error"
                : "_hoist_read_error",
            ),
          ],
        );
      }
      break;
    }
  }
}

// A dynamic tag's patch leaves its variable to the client where the rendered
// template's or content's own state drives the `<return>`.
function registerClientReturn(section: Section) {
  const { returnValueExpr } = section;
  if (returnValueExpr && getSourcesForExpr(returnValueExpr)?.state) {
    getProgram().node.body.push(
      t.expressionStatement(
        callRuntime(
          "_stateful_return",
          t.stringLiteral(
            section.parent
              ? getResumeRegistryId(section, "content")
              : getFile().metadata.marko.id,
          ),
        ),
      ),
    );
  }
}
