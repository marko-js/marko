import { types as t } from "@marko/compiler";
import {
  assertNoArgs,
  assertNoAttributeTags,
  getProgram,
  type Tag,
} from "@marko/compiler/babel-utils";

import { ReservedId } from "../../common/types";
import { assertHasBody, coreTagLink } from "../util/assert";
import {
  type Binding,
  BindingType,
  createBinding,
  getDebugNames,
  reserveId,
} from "../util/bindings";
import { initBranchSection } from "../util/branch-tag";
import {
  generateUidIdentifier,
  getUnusedParamIdentifier,
} from "../util/generate-uid";
import { getAccessorPrefix } from "../util/get-accessor-enums";
import { forEach } from "../util/optional";
import { addAlwaysReason, addReason } from "../util/reasons";
import {
  isTagVarUsed,
  setDerivedFrom,
  trackVarReferences,
} from "../util/references";
import { replaceWithStatements } from "../util/replace-with-statements";
import { callRuntime, importRuntimeFeature } from "../util/runtime";
import runtimeInfo from "../util/runtime-info";
import {
  getPrefixedScopeAccessor,
  getScopeAccessorLiteral,
  getScopeOffsetAccessorLiteral,
} from "../util/scope-accessor";
import { getScopeExpression } from "../util/scope-read";
import {
  branchRendererArgs,
  ensureBodySection,
  ensureSection,
  getScopeIdIdentifier,
  getSection,
  getSectionForBody,
  isSameOrAncestorSection,
  type ControlFlowTagExtra,
  type Section,
} from "../util/sections";
import { addSetupWork } from "../util/setup-work";
import {
  addValue,
  getResumeRegistryId,
  getSignal,
  initValue,
  trimEmptyArgs,
  writeHTMLResumeStatements,
} from "../util/signals";
import { ensureSectionSlot, findSlot, SlotKind } from "../util/slots";
import { ALWAYS } from "../util/sources";
import { createAnalysisArray } from "../util/state";
import { toOnlyExpressionOrBlock } from "../util/to-only-or-block";
import translateVar, {
  buildVarChange,
  isTagVarAssigned,
} from "../util/translate-var";
import { translateByTarget } from "../util/visitors";
import { getExprIfWritten } from "../util/write-guard";
import * as writer from "../util/writer";

// Checked once every body's reads are resolved.
const sharedTags = createAnalysisArray<t.NodePath<t.MarkoTag>>();

export default {
  analyze: {
    enter(tag: t.NodePath<t.MarkoTag>) {
      assertNoArgs(tag);
      assertNoAttributeTags(tag);
      assertHasBody(tag);
      const { node } = tag;
      // Nothing can reach its content: it renders once, for every caller alike.
      if (node.attributes.length) {
        throw tag
          .get("attributes")[0]
          .buildCodeFrameError(
            `The ${coreTagLink(tag)} does not support attributes: its content renders once for every caller, so no one caller can pass it a value.`,
          );
      }
      if (node.body.params.length) {
        throw tag.hub.buildError(
          node.body.params[0],
          `The ${coreTagLink(tag)} takes no [tag parameters](https://markojs.com/docs/reference/language#tag-parameters): nothing passes its content arguments.`,
        );
      }

      const section = ensureSection(tag);
      const bodySection = ensureBodySection(tag.get("body"))!;
      const tagExtra = (node.extra ??= {}) as ControlFlowTagExtra;
      const nodeBinding = (tagExtra.nodeBinding = createBinding(
        "#shared",
        BindingType.dom,
        section,
      ));
      initBranchSection(bodySection, undefined, {
        kind: "shared",
        tag: tagExtra,
      });
      // Each caller finds or creates the scope in setup.
      addSetupWork(section);

      const varBinding = trackVarReferences(tag, BindingType.derived);
      if (varBinding) {
        section.hasReturnedVar = true;
        // Its content takes no parameters, so no call site expression reaches it.
        varBinding.returnedBy = {
          scope: nodeBinding,
          section: bodySection,
          exprs: {},
        };
        reserveId(nodeBinding, ReservedId.ScopeOffset);
        if (isTagVarUsed(tag)) addAlwaysReason(nodeBinding);
      }

      sharedTags.push(tag);
    },
    exit(tag: t.NodePath<t.MarkoTag>) {
      const varBinding = tag.node.var?.extra?.binding;
      const bodySection = getSectionForBody(tag.get("body"))!;
      if (varBinding) {
        if (!bodySection.returnValueExpr) {
          throw tag
            .get("var")
            .buildCodeFrameError(
              `The ${coreTagLink(tag)} content does not [\`<return>\`](https://markojs.com/docs/reference/core-tag#return) a value, so it does not support a [tag variable](https://markojs.com/docs/reference/language#tag-variables). Remove the variable, or add a \`<return>\` to its content.`,
            );
        }
        setDerivedFrom(varBinding, bodySection.returnValueExpr);
      }
    },
  },
  translate: translateByTarget({
    html: {
      enter(tag) {
        writer.flushBefore(tag);
      },
      exit(tag) {
        const { node } = tag;
        const nodeBinding = node.extra!.nodeBinding!;
        const section = getSection(tag);
        const bodySection = getSectionForBody(tag.get("body"))!;
        const sharedIdentifier = generateUidIdentifier("shared");
        writeHTMLResumeStatements(tag);
        const statements: t.Statement[] = [
          t.variableDeclaration("const", [
            t.variableDeclarator(
              sharedIdentifier,
              callRuntime(
                "_shared",
                t.stringLiteral(sharedId(tag, section, nodeBinding)),
                t.arrowFunctionExpression(
                  [],
                  toOnlyExpressionOrBlock(node.body.body),
                ),
                // A body with markup resumes as a branch at this tag.
                ...(bodySection.content
                  ? [
                      getScopeIdIdentifier(section),
                      getScopeAccessorLiteral(nodeBinding),
                    ]
                  : []),
              ),
            ),
          ]),
        ];

        if (node.var) {
          translateVar(
            tag,
            callRuntime("_shared_return", sharedIdentifier),
            "let",
            statements,
          );
          if (isTagVarResumed(tag)) {
            statements.push(
              t.expressionStatement(
                callRuntime(
                  "_shared_var",
                  getScopeIdIdentifier(section),
                  getScopeOffsetAccessorLiteral(nodeBinding),
                  sharedIdentifier,
                ),
              ),
            );
          }
        }

        const link = getExprIfWritten(
          section,
          findSlot(nodeBinding)?.reason,
          callRuntime(
            "_shared_scope",
            getScopeIdIdentifier(section),
            getScopeAccessorLiteral(nodeBinding),
            sharedIdentifier,
          ),
        );
        if (link) statements.push(t.expressionStatement(link));
        replaceWithStatements(tag, statements);
      },
    },
    dom: {
      exit(tag) {
        const { node } = tag;
        const nodeBinding = node.extra!.nodeBinding!;
        const section = getSection(tag);
        const bodySection = getSectionForBody(tag.get("body"))!;
        const signal = getSignal(section, nodeBinding, "shared");
        let tagVar: t.Identifier | undefined;
        if (node.var && isTagVarResumed(tag)) {
          const varBinding = node.var.extra!.binding!;
          const tagVarSignal = initValue(varBinding);
          tagVar = tagVarSignal.identifier;
          tagVarSignal.register = (registryId, value) =>
            callRuntime(
              "_shared_var_resume",
              registryId,
              value,
              getScopeAccessorLiteral(nodeBinding, true),
            );
          tagVarSignal.referenced = true;
          tagVarSignal.buildAssignment = (valueSection, value) =>
            buildVarChange(
              t.memberExpression(
                getScopeExpression(section, valueSection),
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

        if (bodySection.content) importRuntimeFeature("shared");
        const id = sharedId(tag, section, nodeBinding);
        if (!tagVar)
          getProgram().pushContainer(
            "body",
            t.expressionStatement(
              callRuntime("_shared_ready", t.stringLiteral(id)),
            ),
          );
        signal.build = () =>
          callRuntime(
            "_shared",
            getScopeAccessorLiteral(nodeBinding, true),
            t.stringLiteral(id),
            tagVar &&
              t.arrowFunctionExpression([getUnusedParamIdentifier()], tagVar),
            ...trimEmptyArgs(branchRendererArgs.get(bodySection)),
          );

        addValue(section, node.extra, signal);
        replaceWithStatements(tag);
      },
    },
  }),
  types: runtimeInfo.name + "/tags/shared.d.marko",
} as Tag;

// A body reads nothing of its template: its scope outlives every caller, so a
// read of one would tie it to whichever happened to create it.
export function assertSharedBodies() {
  for (const tag of sharedTags) {
    const bodySection = getSectionForBody(tag.get("body"))!;
    const outer = findOuterRead(bodySection, bodySection);
    if (outer) {
      throw tag
        .get("name")
        .buildCodeFrameError(
          `The ${coreTagLink(tag)} content reads \`${getDebugNames(outer)}\` from outside the tag. Its content renders once and is shared by every caller, so it can read only \`$global\` and module scope.`,
        );
    }

    if (bodySection.hasAwait) {
      throw tag
        .get("name")
        .buildCodeFrameError(
          `The ${coreTagLink(tag)} content does not support the [\`<await>\` tag](https://markojs.com/docs/reference/core-tag#await): it renders once, in one piece, for every caller.`,
        );
    }

    if (bodySection.content) getProgram().node.extra.hasUnmountCleanup = true;
    // A new caller must find the same return object, even for a static body.
    if (bodySection.content || isTagVarUsed(tag)) {
      addReason(ensureSectionSlot(bodySection, SlotKind.Scope), ALWAYS);
    }
  }
}

function findOuterRead(section: Section, body: Section): Binding | undefined {
  let outer: Binding | undefined;
  const check = (binding: Binding) => {
    if (!isSameOrAncestorSection(body, binding.section)) outer ||= binding;
  };
  forEach(section.referencedClosures, check);
  forEach(section.referencedConstants, check);
  for (let i = 0; !outer && i < section.children.length; i++) {
    outer = findOuterRead(section.children[i], body);
  }
  return outer;
}

function isTagVarResumed(tag: t.NodePath<t.MarkoTag>) {
  return !tag.node.var!.extra!.binding!.pruned || isTagVarAssigned(tag);
}

// Reuse the variable registration for both the shared scope and its ready
// stream. A body without one needs its own id.
function sharedId(
  tag: t.NodePath<t.MarkoTag>,
  section: Section,
  binding: Binding,
) {
  return tag.node.var && isTagVarResumed(tag)
    ? getResumeRegistryId(section, tag.node.var.extra!.binding, "var")
    : getResumeRegistryId(section, binding, "shared");
}
