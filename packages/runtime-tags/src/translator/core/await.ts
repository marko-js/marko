import { types as t } from "@marko/compiler";
import {
  assertNoArgs,
  assertNoAttributeTags,
  assertNoVar,
  type Tag,
} from "@marko/compiler/babel-utils";

import {
  assertHasBody,
  assertNoSpreadAttrs,
  assertOnlyValueAttr,
  coreTagLink,
} from "../util/assert";
import { BindingType } from "../util/bindings";
import { initBranchSection } from "../util/branch-tag";
import { isPatch } from "../util/marko-config";
import { onReasonsSettled } from "../util/patch/decisions";
import { awaitMayRenderClientBranch } from "../util/patch/refresh";
import {
  hasStatefulBranchExpr,
  patchFillsSection,
  patchMayFillSection,
  recordAwaitedParams,
  rendersOnlyItsValue,
} from "../util/patch/structure";
import { alwaysPairs, getExprRootGroupArgs } from "../util/patch/writers";
import { getSourcesForExpr } from "../util/reasons";
import {
  onFinalizeReferences,
  setDerivedFrom,
  trackParamsReferences,
} from "../util/references";
import { replaceWithStatements } from "../util/replace-with-statements";
import {
  absentArg,
  callRuntime,
  importRuntimeFeature,
  linkRuntimeFeature,
} from "../util/runtime";
import runtimeInfo from "../util/runtime-info";
import { getScopeAccessorLiteral } from "../util/scope-accessor";
import { scopeIdentifier } from "../util/scope-read";
import {
  branchRendererArgs,
  ensureSection,
  ensureBodySection,
  getScopeIdIdentifier,
  getSection,
  getSectionForBody,
  mayMergeWithText,
  type ControlFlowTagExtra,
  type Section,
} from "../util/sections";
import { addSetupWork } from "../util/setup-work";
import {
  addStatement,
  addValue,
  getSignal,
  trimEmptyArgs,
  writeHTMLResumeStatements,
} from "../util/signals";
import * as structure from "../util/structure";
import { toOnlyExpressionOrBlock } from "../util/to-only-or-block";
import { translateByTarget } from "../util/visitors";
import { getWriteGuard } from "../util/write-guard";
import * as writer from "../util/writer";

export default {
  analyze(tag: t.NodePath<t.MarkoTag>) {
    assertNoVar(tag);
    assertNoArgs(
      tag,
      "Write the promise as a value attribute and receive the result as a tag parameter instead: `<await|result|=promise>`.",
    );
    assertNoSpreadAttrs(tag);
    assertNoAttributeTags(
      tag,
      "For pending and error UI, wrap the `<await>` in a [`<try>` tag](https://markojs.com/docs/reference/core-tag#try) with `<@placeholder>` and `<@catch|err|>` attribute tags.",
    );
    const { node } = tag;
    const tagBody = tag.get("body");
    const { valueAttr } = assertOnlyValueAttr(tag, true);
    assertHasBody(tag);

    if (
      node.body.params.length &&
      (node.body.params.length > 1 ||
        node.body.params[0].type === "RestElement")
    ) {
      throw tag
        .get("name")
        .buildCodeFrameError(
          `The ${coreTagLink(tag)} only supports a single parameter.`,
        );
    }

    const section = ensureSection(tag);
    const tagExtra = (tag.node.extra ??= {}) as ControlFlowTagExtra;
    tagExtra.nodeBinding = structure.markerNode(tag, section);

    const bodySection = ensureBodySection(tagBody)!;
    bodySection.suppliedParams = 1;
    const valueExtra = (valueAttr.value.extra ??= {});
    if (isPatch()) {
      // A caller passing the client's state for a param the promise derives from has it settle.
      onFinalizeReferences(() =>
        recordAwaitedParams(getSourcesForExpr(valueExtra)),
      );
      // An await a patch may reach pairs its body through a `PatchChild` entry; one the client
      // settles lands it where a patch creates its scope.
      onReasonsSettled(() => {
        if (patchMayFillSection(section)) {
          linkRuntimeFeature("patches/await");
          if (hasStatefulBranchExpr(bodySection)) {
            linkRuntimeFeature("patches/await-client-settled");
          }
        }
      });
    }

    const paramsBinding = trackParamsReferences(tagBody, BindingType.derived);

    if (paramsBinding) {
      // The content waits on the promise even when nothing reads its result.
      valueExtra.pure = false;
      setDerivedFrom(paramsBinding, valueExtra);
    }

    tagExtra.textBefore = mayMergeWithText(tag, true);
    initBranchSection(bodySection, valueExtra, {
      kind: "await",
      tag: tagExtra,
    });

    // The content renderer is initialized unconditionally in setup.
    addSetupWork(section);
  },
  translate: translateByTarget({
    html: {
      enter(tag) {
        writer.flushBefore(tag);
      },
      exit(tag) {
        const { node } = tag;
        const [valueAttr] = node.attributes;
        const tagExtra = node.extra!;
        const nodeBinding = tagExtra.nodeBinding!;
        const tagBody = tag.get("body");
        const section = getSection(tag);
        const bodySection = getSectionForBody(tagBody)!;
        const patches = isPatch();
        // The client always settles a promise of its own state, as one a caller passes where
        // its group holds the client's bit: a patch awaits its copy and writes no pending entry.
        const clientSettles = patches && hasStatefulBranchExpr(bodySection);
        writeHTMLResumeStatements(tag);

        const scopeId = getScopeIdIdentifier(section);
        const accessor = getScopeAccessorLiteral(nodeBinding);
        const content = t.arrowFunctionExpression(
          node.body.params,
          toOnlyExpressionOrBlock(node.body.body),
        );
        // A patch page always marks a patchable boundary: the
        // flush pairs its body through the resumed branch link.
        const markerGuard = patchFillsSection(section)
          ? t.numericLiteral(1)
          : getWriteGuard(section, bodySection.reason, true);
        const awaitCall = patches
          ? callRuntime(
              "_await",
              scopeId,
              accessor,
              valueAttr.value,
              content,
              markerGuard,
              clientSettles ? t.numericLiteral(1) : absentArg(0),
              // An always-pairing body renders paired outside structure a flush may create.
              alwaysPairs(bodySection) ? t.numericLiteral(1) : absentArg(0),
              // Pending, its body may yet keep content made before it.
              awaitMayRenderClientBranch(bodySection)
                ? t.numericLiteral(1)
                : absentArg(0),
              // A promise no patch changes is the live page's to settle.
              ...withOwnValueOnly(
                getExprRootGroupArgs(section, bodySection.branchExpr!),
                bodySection,
              ),
            )
          : callRuntime(
              "_await",
              scopeId,
              accessor,
              valueAttr.value,
              content,
              markerGuard,
            );
        replaceWithStatements(tag, [t.expressionStatement(awaitCall)]);
      },
    },
    dom: {
      exit(tag) {
        const { node } = tag;
        const tagExtra = node.extra!;
        const nodeBinding = tagExtra.nodeBinding!;
        const section = getSection(tag);
        const bodySection = getSectionForBody(tag.get("body"))!;
        const signal = getSignal(section, nodeBinding, "await_promise");
        const valueExpr = node.attributes[0].value;

        signal.build = () => {
          const branchRenderArgs = branchRendererArgs.get(bodySection);
          const branchParams = branchRenderArgs.pop();
          (signal.prependStatements ||= []).push(
            t.variableDeclaration("const", [
              t.variableDeclarator(
                t.identifier(bodySection.name),
                callRuntime(
                  "_await_content",
                  getScopeAccessorLiteral(nodeBinding, true),
                  ...trimEmptyArgs(branchRenderArgs),
                ),
              ),
            ]),
          );
          importRuntimeFeature("catch");
          return callRuntime(
            "_await_promise",
            getScopeAccessorLiteral(nodeBinding, true),
            branchParams,
          );
        };

        addStatement(
          "render",
          section,
          undefined,
          t.callExpression(t.identifier(bodySection.name), [scopeIdentifier]),
        );

        addValue(section, valueExpr.extra, signal, valueExpr);

        replaceWithStatements(tag);
      },
    },
  }),
  types: runtimeInfo.name + "/tags/await.d.marko",
} as Tag;

// A body only its value renders is created with its scope, so the writer forces no entry for it.
function withOwnValueOnly(groupArgs: t.Expression[], body: Section) {
  return rendersOnlyItsValue(body)
    ? [
        groupArgs[0] || absentArg(0),
        groupArgs[1] || absentArg(0),
        t.numericLiteral(1),
      ]
    : groupArgs;
}
