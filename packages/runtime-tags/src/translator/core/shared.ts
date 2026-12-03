import { types as t } from "@marko/compiler";
import {
  assertNoArgs,
  assertNoAttributeTags,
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
import { addAlwaysReason, addReason, addReasonExprs } from "../util/reasons";
import {
  isTagVarUsed,
  mergeTagReferences,
  setDerivedFrom,
  trackParamsReferences,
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
import { addSetupExpr } from "../util/setup-work";
import {
  addValue,
  getResumeRegistryId,
  getSignal,
  initValue,
  trimEmptyArgs,
  writeHTMLResumeStatements,
} from "../util/signals";
import {
  ensureSectionSlot,
  ensureSlot,
  findSlot,
  SlotKind,
} from "../util/slots";
import { ALWAYS } from "../util/sources";
import { createAnalysisArray } from "../util/state";
import { toOnlyExpressionOrBlock } from "../util/to-only-or-block";
import { toObjectProperty } from "../util/to-property-name";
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
      const { params } = node.body;
      if (params.length > 1 || params[0]?.type === "RestElement") {
        throw tag
          .get("name")
          .buildCodeFrameError(
            `The ${coreTagLink(tag)} only supports a single parameter, which receives its attributes.`,
          );
      }

      const section = ensureSection(tag);
      const tagBody = tag.get("body");
      const bodySection = ensureBodySection(tagBody)!;
      const tagExtra = mergeTagReferences(section, node) as ControlFlowTagExtra;
      const nodeBinding = (tagExtra.nodeBinding = createBinding(
        "#shared",
        BindingType.dom,
        section,
      ));
      bodySection.suppliedParams = 1;
      initBranchSection(bodySection, tagExtra, {
        kind: "shared",
        tag: tagExtra,
      });
      // Its parameter is the tag's attributes, as the first caller wrote them.
      const paramsBinding = trackParamsReferences(tagBody, BindingType.derived);
      if (paramsBinding) setDerivedFrom(paramsBinding, tagExtra);
      addSetupExpr(section, node);
      // A caller whose attributes can change keeps the scope it found.
      addReasonExprs(ensureSlot(nodeBinding), tagExtra);

      const varBinding = trackVarReferences(tag, BindingType.derived);
      if (varBinding) {
        section.hasReturnedVar = true;
        // Its parameters are read once, so no call site expression reaches it.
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
        const input = buildInput(node);
        writeHTMLResumeStatements(tag);
        const statements: t.Statement[] = [
          t.variableDeclaration("const", [
            t.variableDeclarator(
              sharedIdentifier,
              callRuntime(
                "_shared",
                t.stringLiteral(
                  getResumeRegistryId(section, nodeBinding, "shared"),
                ),
                t.arrowFunctionExpression(
                  node.body.params,
                  toOnlyExpressionOrBlock(node.body.body),
                ),
                // A body with markup resumes as a branch at this tag.
                ...(bodySection.content
                  ? [
                      input || t.numericLiteral(0),
                      getScopeIdIdentifier(section),
                      getScopeAccessorLiteral(nodeBinding),
                    ]
                  : [input]),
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
                  t.stringLiteral(
                    getResumeRegistryId(
                      section,
                      node.var.extra!.binding,
                      "var",
                    ),
                  ),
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
        const input = buildInput(node);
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
        signal.build = () =>
          callRuntime(
            "_shared",
            getScopeAccessorLiteral(nodeBinding, true),
            t.stringLiteral(
              getResumeRegistryId(section, nodeBinding, "shared"),
            ),
            tagVar &&
              t.arrowFunctionExpression([getUnusedParamIdentifier()], tagVar),
            ...trimEmptyArgs(branchRendererArgs.get(bodySection)),
          );

        addValue(
          section,
          node.extra,
          signal,
          input &&
            t.arrowFunctionExpression([getUnusedParamIdentifier()], input),
        );
        replaceWithStatements(tag);
      },
    },
  }),
  types: runtimeInfo.name + "/tags/shared.d.marko",
} as Tag;

// A body reads only its parameters: its scope outlives every caller, so a read
// of one would tie it to whichever happened to create it.
export function assertSharedBodies() {
  for (const tag of sharedTags) {
    const bodySection = getSectionForBody(tag.get("body"))!;
    const outer = findOuterRead(bodySection, bodySection);
    if (outer) {
      throw tag
        .get("name")
        .buildCodeFrameError(
          `The ${coreTagLink(tag)} content reads \`${getDebugNames(outer)}\` from outside the tag. Its content is rendered once and shared by every caller, so it can only read its [tag parameters](https://markojs.com/docs/reference/language#tag-parameters): pass the value as an attribute and read it from them.`,
        );
    }

    if (hasAwait(bodySection)) {
      throw tag
        .get("name")
        .buildCodeFrameError(
          `The ${coreTagLink(tag)} content does not support the [\`<await>\` tag](https://markojs.com/docs/reference/core-tag#await): it renders once, in one piece, for every caller. Await the value outside the tag and pass the result as an attribute.`,
        );
    }

    // Markup resumes as a branch its template detaches, so both reach the client.
    if (bodySection.content) {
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

function hasAwait(section: Section): boolean {
  return section.branch?.kind === "await" || section.children.some(hasAwait);
}

function buildInput(tag: t.MarkoTag) {
  if (tag.attributes.length) {
    return t.objectExpression(
      tag.attributes.map((attr) =>
        attr.type === "MarkoSpreadAttribute"
          ? t.spreadElement(attr.value)
          : toObjectProperty(attr.name, attr.value),
      ),
    );
  }
}

function isTagVarResumed(tag: t.NodePath<t.MarkoTag>) {
  return !tag.node.var!.extra!.binding!.pruned || isTagVarAssigned(tag);
}
