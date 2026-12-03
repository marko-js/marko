import { types as t } from "@marko/compiler";
import {
  assertNoArgs,
  assertNoParams,
  isNativeTag,
  type Tag,
} from "@marko/compiler/babel-utils";

import { isEventHandler } from "../../common/helpers";
import {
  assertHasVar,
  assertIdentifierVar,
  assertNoBodyContent,
  assertNoSpreadAttrs,
  assertNoTagVarMutation,
  assertOnlyValueAttr,
} from "../util/assert";
import { type Binding, BindingType } from "../util/bindings";
import {
  generateUidIdentifier,
  getUnusedParamIdentifier,
} from "../util/generate-uid";
import { isOutputDOM } from "../util/marko-config";
import { addReason } from "../util/reasons";
import {
  mergeReferences,
  onFinalizeReferences,
  setDerivedFrom,
  trackVarReferences,
} from "../util/references";
import { replaceWithStatements } from "../util/replace-with-statements";
import { callRuntime } from "../util/runtime";
import runtimeInfo from "../util/runtime-info";
import { getScopeAccessorLiteral } from "../util/scope-accessor";
import { createScopeReadExpression, scopeIdentifier } from "../util/scope-read";
import {
  ensureSection,
  getScopeIdIdentifier,
  getSection,
} from "../util/sections";
import {
  addValue,
  getResumeRegistryId,
  getSignal,
  initValue,
  signalHasWork,
} from "../util/signals";
import { ensureSlot } from "../util/slots";
import { ALWAYS } from "../util/sources";
import { getMemberExpressionPropString } from "../util/to-property-name";
import translateVar from "../util/translate-var";
import { getWriteReason } from "../util/write-guard";
import { toConstTag } from "../visitors/program/pre-analyze";

const kFn = Symbol("<action> function");
const kEscapes = Symbol("<action> variable escapes");
declare module "@marko/compiler/dist/types" {
  export interface MarkoTagExtra {
    [kFn]?: Binding;
    [kEscapes]?: true;
  }
}

export default {
  // The function becomes a `<const>` of its own, which the callable reads when called.
  transform(tag: t.NodePath<t.MarkoTag>) {
    const { node } = tag;
    const [attr] = node.attributes;
    if (
      attr?.type === "MarkoAttribute" &&
      attr.name === "value" &&
      node.var?.type === "Identifier"
    ) {
      const fn = generateUidIdentifier(node.var.name + "Fn");
      tag.insertBefore(toConstTag(fn, attr.value));
      attr.value = t.identifier(fn.name);
    }
  },
  analyze(tag: t.NodePath<t.MarkoTag>) {
    assertNoSpreadAttrs(tag);
    const { valueAttr } = assertOnlyValueAttr(tag);
    assertNoArgs(tag);
    assertNoParams(tag);
    assertNoBodyContent(tag);
    assertHasVar(tag, "For example: `<action/save(ev) { … }>`.");
    assertIdentifierVar(tag);
    assertNoTagVarMutation(tag);

    // Client state only the runtime writes: one callable per scope, made as it is created.
    const binding = trackVarReferences(tag, BindingType.let)!;
    binding.assignedByTag = true;
    const tagExtra = mergeReferences(ensureSection(tag), tag.node, [
      valueAttr?.value,
    ]);
    setDerivedFrom(binding, tagExtra);
    tagExtra.initialValue = true;
    const { referencePaths } = tag.scope.getBinding(
      (tag.node.var as t.Identifier).name,
    )!;
    if (referencePaths.some(isEscapingRead)) tagExtra[kEscapes] = true;
    if (valueAttr) {
      const fn = (valueAttr.value as t.Identifier).extra!.binding!;
      tagExtra[kFn] = fn;
      // A call after resume reads the function, so the server writes it.
      onFinalizeReferences(() => {
        if (!binding.pruned) addReason(ensureSlot(fn), ALWAYS);
      });
    }
  },
  translate: {
    exit(tag) {
      const { node } = tag;
      const tagExtra = node.extra!;
      const section = getSection(tag);
      const binding = node.var!.extra!.binding!;
      // Nothing reads it, so nothing makes its callable.
      if (binding.pruned) {
        replaceWithStatements(tag);
        return;
      }
      const registerId = getResumeRegistryId(section, binding, "action");

      if (isOutputDOM()) {
        const fn = tagExtra[kFn];
        const signal = initValue(binding, "_let");
        const store = signal.build!;
        const pending =
          !tagExtra[kEscapes] && binding.propertyAliases?.get("pending");
        const pendingSignal = pending && getSignal(pending.section, pending);
        if (pendingSignal) pendingSignal.referenced = true;
        if (fn) getSignal(fn.canonical.section, fn.canonical).forceStore = true;
        addValue(section, tagExtra, signal, node.attributes[0]?.value);
        // A value the server writes, anywhere an escaping variable may go, resumes by its registration.
        const resumes = !!(tagExtra[kEscapes] || getWriteReason(binding));
        signal.build = () =>
          callRuntime(
            resumes ? "_action_resume" : "_action",
            store(),
            getScopeAccessorLiteral(binding, true, true),
            fn &&
              t.arrowFunctionExpression(
                [scopeIdentifier],
                createScopeReadExpression(fn.canonical, section),
              ),
            tagExtra[kEscapes]
              ? t.numericLiteral(1)
              : pendingSignal && signalHasWork(pendingSignal)
                ? t.arrowFunctionExpression(
                    [getUnusedParamIdentifier()],
                    pendingSignal.identifier,
                  )
                : undefined,
            resumes && t.stringLiteral(registerId),
          );
      } else {
        translateVar(
          tag,
          callRuntime(
            "_action",
            getScopeIdIdentifier(section),
            t.stringLiteral(registerId),
          ),
          "let",
        );
      }

      replaceWithStatements(tag);
    },
  },
  parseOptions: {
    openTagOnly: true,
  },
  types: runtimeInfo.name + "/tags/action.d.marko",
} as Tag;

// A read the variable leaves as it is (a call, `.pending`, a native element's
// handler) keeps it one callable; anything else may hold it, so it is replaced.
function isEscapingRead(ref: t.NodePath) {
  const { node, parent, parentPath } = ref;
  switch (parent.type) {
    case "CallExpression":
    case "OptionalCallExpression":
      return parent.callee !== node;
    case "MemberExpression":
    case "OptionalMemberExpression":
      return (
        parent.object !== node ||
        getMemberExpressionPropString(parent) !== "pending"
      );
    case "MarkoAttribute":
      return !(
        isEventHandler(parent.name) &&
        isNativeTag(parentPath!.parentPath as t.NodePath<t.MarkoTag>)
      );
    default:
      return true;
  }
}
