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
import { isValueRead } from "../util/finalize-references";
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

const kFn = Symbol("<action> function");
declare module "@marko/compiler/dist/types" {
  export interface MarkoTagExtra {
    [kFn]?: Binding;
  }
}

export default {
  transform(tag: t.NodePath<t.MarkoTag>) {
    const { node } = tag;
    const [attr] = node.attributes;
    // Checked as written, before its defaults move out.
    assertHasVar(tag, "For example: `<action/[save, pending](ev) { … }>`.");
    const call = assertTupleVar(tag);
    // The function becomes a `<const>` of its own, which the callable reads when called.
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

    // Client state only the runtime writes: one callable per scope, made as it is
    // created, beside whether one of its acts is open.
    const binding = trackVarReferences(tag, BindingType.let)!;
    binding.assignedByTag = true;
    const tagExtra = mergeReferences(ensureSection(tag), tag.node, [
      valueAttr?.value,
    ]);
    setDerivedFrom(binding, tagExtra);
    if (valueAttr) {
      tagExtra[kFn] = (valueAttr.value as t.Identifier).extra!.binding!;
      // A call after resume reads the function, so the server writes it.
      onFinalizeReferences(() => {
        if (!binding.pruned) addReason(ensureSlot(tagExtra[kFn]!), ALWAYS);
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
        const [call, pending] = (node.var as t.ArrayPattern).elements;
        const signal = initValue(binding, "_let");
        const store = signal.build!;
        addValue(section, tagExtra, signal, node.attributes[0]?.value);
        // A callable the server writes, or one a read takes as a value, resumes by its
        // registration (main's getter rule, `isValueRead`).
        const resumes = !!(
          someAlias(call!.extra!.binding!, hasValueRead) ||
          getWriteReason(call!.extra!.binding!)
        );
        // A patch binds it into a scope it creates, as any scope-bound registration.
        if (resumes && isPatch()) importRuntimeFeature("patches/bind");
        // A resumed scope's callable is its registration's, so its id leads the rarer args.
        signal.build = () =>
          callRuntime(
            resumes ? "_action_resume" : "_action",
            store(),
            resumes && t.stringLiteral(registerId),
            tagExtra[kFn] &&
              t.arrowFunctionExpression(
                [scopeIdentifier],
                createScopeReadExpression(tagExtra[kFn].canonical, section),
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

// The variable is `[fn]` or `[fn, pending]`, each a name, so the syntax stays open to change.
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

function hasValueRead(binding: Binding) {
  return someReadOf(binding, isValueRead);
}
