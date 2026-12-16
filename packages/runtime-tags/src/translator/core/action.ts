import { types as t } from "@marko/compiler";
import {
  assertNoArgs,
  assertNoParams,
  type Tag,
} from "@marko/compiler/babel-utils";

import {
  assertHasVar,
  assertNoBodyContent,
  assertNoSpreadAttrs,
  assertNoTagVarMutation,
  assertOnlyValueAttr,
  coreTagLink,
  valueAttrLink,
} from "../util/assert";
import {
  type Binding,
  BindingType,
  someAlias,
  someReadOf,
} from "../util/bindings";
import { getValueKind, isNoFunction } from "../util/evaluate";
import { isServerValueRead } from "../util/finalize-references";
import { generateUidIdentifier } from "../util/generate-uid";
import { getFnParent, getRunsAs } from "../util/get-root";
import isInvokedFunction from "../util/is-invoked-function";
import { isOutputDOM, isPatch } from "../util/marko-config";
import { addReason } from "../util/reasons";
import {
  mergeReferences,
  onFinalizeReferences,
  setDerivedFrom,
  trackVarReferences,
} from "../util/references";
import { replaceWithStatements } from "../util/replace-with-statements";
import { callRuntime, importRuntimeFeature } from "../util/runtime";
import runtimeInfo from "../util/runtime-info";
import { createScopeReadExpression, scopeIdentifier } from "../util/scope-read";
import {
  ensureSection,
  getScopeIdIdentifier,
  getSection,
} from "../util/sections";
import { addValue, getResumeRegistryId, initValue } from "../util/signals";
import { ensureSlot } from "../util/slots";
import { ALWAYS } from "../util/sources";
import translateVar from "../util/translate-var";
import { getWriteReason } from "../util/write-guard";
import { toConstTag } from "../visitors/program/pre-analyze";

export default {
  transform(tag: t.NodePath<t.MarkoTag>) {
    const { node } = tag;
    const [attr] = node.attributes;
    // Reject defaults before the transform moves them out of the pattern.
    assertHasVar(tag, "For example: `<action/[save, pending](ev) { … }>`.");
    const call = assertTupleVar(tag);
    // Each call reads the latest function from the scope.
    if (attr?.type === "MarkoAttribute" && attr.name === "value") {
      const fn = generateUidIdentifier(call.name + "Fn");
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
    const names = (tag.node.var as t.ArrayPattern).elements as t.Identifier[];
    for (const name of names) assertNoTagVarMutation(tag, name);
    const [call] = names;
    for (const ref of tag.scope.getBinding(call.name)!.referencePaths) {
      if (isInvokedFunction(ref) && !getRunsAs(getFnParent(ref))) {
        throw ref.buildCodeFrameError(
          `\`${call.name}\` is an ${coreTagLink(tag)}'s function, so it can only be called within a script or function, not while rendering.`,
        );
      }
    }
    if (valueAttr && isNoFunction(getValueKind(valueAttr.value, tag))) {
      throw tag
        .get("attributes")
        .find((attr) => attr.node === valueAttr)!
        .buildCodeFrameError(
          `The ${coreTagLink(tag)} ${valueAttrLink} must be a function.`,
        );
    }

    // The runtime creates one callable per scope and updates its pending state.
    const binding = trackVarReferences(tag, BindingType.let)!;
    binding.assignedByTag = true;
    const tagExtra = mergeReferences(ensureSection(tag), tag.node, [
      valueAttr?.value,
    ]);
    setDerivedFrom(binding, tagExtra);
    if (valueAttr) {
      const fn = valueAttr.value.extra!.binding!;
      // A call after resume reads the function, so the server writes it.
      onFinalizeReferences(() => {
        if (!binding.pruned) addReason(ensureSlot(fn), ALWAYS);
      });
    }
  },
  translate: {
    exit(tag) {
      const { node } = tag;
      const section = getSection(tag);
      const binding = node.var!.extra!.binding!;
      if (binding.pruned) {
        replaceWithStatements(tag);
        return;
      }
      const registerId = getResumeRegistryId(section, binding, "action");

      if (isOutputDOM()) {
        const [call, pending] = (node.var as t.ArrayPattern).elements;
        const callable = call!.extra!.binding!;
        const value = node.attributes[0]?.value;
        const fn = value?.extra?.binding;
        const signal = initValue(binding, "_let");
        const store = signal.build!;
        addValue(section, node.extra, signal, value);
        // Keep the registration when the server can pass the callable as a value.
        const resumes = !!(
          someAlias(callable, hasServerValueRead) || getWriteReason(callable)
        );
        if (resumes && isPatch()) importRuntimeFeature("patches/bind");
        signal.build = () =>
          callRuntime(
            resumes ? "_action_resume" : "_action",
            store(),
            resumes && t.stringLiteral(registerId),
            fn &&
              t.arrowFunctionExpression(
                [scopeIdentifier],
                createScopeReadExpression(fn.canonical, section),
              ),
            pending && !pending.extra!.binding!.pruned && t.numericLiteral(1),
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

function assertTupleVar(tag: t.NodePath<t.MarkoTag>) {
  const tagVar = tag.node.var!;
  if (
    tagVar.type !== "ArrayPattern" ||
    !tagVar.elements.length ||
    tagVar.elements.length > 2 ||
    !tagVar.elements.every(isName)
  ) {
    throw tag
      .get("var")
      .buildCodeFrameError(
        `The ${coreTagLink(tag)} variable must be an array of one or two names: its function, then whether it is pending. For example: \`<action/[save, pending]>\`.`,
      );
  }
  return tagVar.elements[0] as t.Identifier;
}

function isName(el: t.ArrayPattern["elements"][number]) {
  return el?.type === "Identifier";
}

function hasServerValueRead(binding: Binding) {
  return someReadOf(binding, isServerValueRead);
}
