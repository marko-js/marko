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
  assertNoBodyContent,
  assertNoSpreadAttrs,
  assertNoTagVarMutation,
  assertOnlyValueAttr,
  coreTagLink,
} from "../util/assert";
import { type Binding, BindingType } from "../util/bindings";
import { generateUidIdentifier } from "../util/generate-uid";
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
const kEscapes = Symbol("<action> function escapes");
declare module "@marko/compiler/dist/types" {
  export interface MarkoTagExtra {
    [kFn]?: Binding;
    [kEscapes]?: true;
  }
}

export default {
  transform(tag: t.NodePath<t.MarkoTag>) {
    const { node } = tag;
    const [attr] = node.attributes;
    // Checked as written, before its defaults move out.
    assertHasVar(tag, "For example: `<action/[save, pending](ev) { … }>`.");
    const [call] = assertTupleVar(tag);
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
    const [call, pending] = (tag.node.var as t.ArrayPattern).elements as [
      t.Identifier,
      t.Identifier?,
    ];
    assertNoTagVarMutation(tag, call);
    if (pending) assertNoTagVarMutation(tag, pending);

    // Client state only the runtime writes: one callable per scope, made as it is
    // created, beside whether one of its acts is open.
    const binding = trackVarReferences(tag, BindingType.let)!;
    binding.assignedByTag = true;
    const tagExtra = mergeReferences(ensureSection(tag), tag.node, [
      valueAttr?.value,
    ]);
    setDerivedFrom(binding, tagExtra);
    if (
      tag.scope.getBinding(call.name)!.referencePaths.some(isEscapingRead)
    ) {
      tagExtra[kEscapes] = true;
    }
    if (valueAttr) {
      const callBinding = call.extra!.binding!;
      tagExtra[kFn] = (valueAttr.value as t.Identifier).extra!.binding!;
      // A call after resume reads the function, so the server writes it.
      onFinalizeReferences(() => {
        if (!callBinding.pruned) addReason(ensureSlot(tagExtra[kFn]!), ALWAYS);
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
        // A callable the server writes, anywhere an escaping one may go, resumes by its registration.
        const resumes = !!(
          tagExtra[kEscapes] || getWriteReason(call!.extra!.binding!)
        );
        signal.build = () =>
          callRuntime(
            resumes ? "_action_resume" : "_action",
            store(),
            tagExtra[kFn] &&
              t.arrowFunctionExpression(
                [scopeIdentifier],
                createScopeReadExpression(tagExtra[kFn].canonical, section),
              ),
            pending && !pending.extra!.binding!.pruned && t.numericLiteral(1),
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

// The variable is `[fn]` or `[fn, pending]`, each a name, so the syntax stays open to change.
function assertTupleVar(tag: t.NodePath<t.MarkoTag>) {
  const tagVar = tag.node.var!;
  if (
    tagVar.type !== "ArrayPattern" ||
    !tagVar.elements.length ||
    tagVar.elements.length > 2 ||
    !tagVar.elements.every((el) => el?.type === "Identifier")
  ) {
    throw tag
      .get("var")
      .buildCodeFrameError(
        `The ${coreTagLink(tag)} variable must be an array of one or two names: its function, then whether it is pending. For example: \`<action/[save, pending]>\`.`,
      );
  }
  return tagVar.elements as [t.Identifier, t.Identifier?];
}

// A read that leaves the callable as it is (a call, a native element's handler)
// never holds it; anything else may, so the server may write it there.
function isEscapingRead(ref: t.NodePath) {
  const { parent } = ref;
  switch (parent.type) {
    case "CallExpression":
    case "OptionalCallExpression":
      return parent.callee !== ref.node;
    case "MarkoAttribute":
      return !(
        isEventHandler(parent.name) &&
        isNativeTag(ref.parentPath!.parentPath as t.NodePath<t.MarkoTag>)
      );
    default:
      return true;
  }
}
