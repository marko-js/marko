import {
  assertNoArgs,
  assertNoParams,
  getProgram,
  type Tag,
} from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import { ReservedId } from "../../common/types";
import { toAccess } from "../../html/serializer";
import {
  assertHasVar,
  assertIdentifierVar,
  assertNoBodyContent,
  assertNoSpreadAttrs,
  assertOnlyValueAttr,
  coreTagLink,
} from "../util/assert";
import { BindingType, getDebugAccess, reserveId } from "../util/bindings";
import evaluate, {
  getAllKinds,
  getValueKind,
  isNoFunction,
  isPure,
  KIND_NULLISH,
} from "../util/evaluate";
import { getKnownAttrValues } from "../util/get-known-attr-values";
import { isOptimize, isOutputDOM, isPatch } from "../util/marko-config";
import { getLetChanges } from "../util/patch/writers";
import { addReason } from "../util/reasons";
import {
  mergeReferences,
  onFinalizeReferences,
  setDerivedFrom,
  trackVarReferences,
} from "../util/references";
import { replaceWithStatements } from "../util/replace-with-statements";
import runtimeInfo from "../util/runtime-info";
import { getScopeExpression } from "../util/scope-read";
import { ensureSection, getSection } from "../util/sections";
import {
  addValue,
  initValue,
  setSectionDebugVar,
  signalHasWork,
  writeSlot,
} from "../util/signals";
import { findSlot, ensureSlot, SlotKind } from "../util/slots";
import { ALWAYS } from "../util/sources";
import translateVar from "../util/translate-var";

export default {
  analyze(tag: t.NodePath<t.MarkoTag>) {
    const { node } = tag;
    const tagVar = node.var;
    assertNoSpreadAttrs(tag);
    const { valueAttr, valueChangeAttr } = assertOnlyValueAttr(
      tag,
      false,
      true,
      tagVar ? (attr) => getEventHandlerHint(attr, tagVar) : getDeclarationHint,
    );
    assertNoArgs(tag);
    assertNoParams(tag);
    assertNoBodyContent(tag);
    assertHasVar(tag, "For example: `<let/count=0>`.");
    assertIdentifierVar(tag);

    if (
      valueChangeAttr &&
      isNoFunction(getValueKind(valueChangeAttr.value, tag))
    ) {
      throw tag
        .get("attributes")
        .find((attr) => attr.node === valueChangeAttr)!
        .get("value")
        .buildCodeFrameError(
          `The ${coreTagLink(tag)} [\`valueChange=\` attribute](https://markojs.com/docs/reference/core-tag#controllable-let) must be a function.`,
        );
    }

    const tagSection = ensureSection(tag);
    const binding = trackVarReferences(tag, BindingType.let)!;
    const tagExtra = mergeReferences(tagSection, tag.node, [
      valueAttr?.value,
      valueChangeAttr?.value,
    ]);

    setDerivedFrom(binding, tagExtra);
    const initial = valueAttr && evaluate(valueAttr.value);
    tagExtra.pure = !initial || isPure(initial);
    // A patch build ships every `<let>` as if a handler assigned it.
    if (isPatch()) getProgram().node.extra.isInteractive = true;

    if (valueChangeAttr) {
      binding.followsValue = true;
      valueChangeAttr.value.extra!.changeHandler = true;
      const changeSlot = ensureSlot(binding, SlotKind.ChangeHandler);
      // The runtime reads the change handler at the value's reserved id.
      reserveId(binding, ReservedId.ChangeHandler);
      tagExtra.retained = true;
      tagExtra.pure &&= isPure(evaluate(valueChangeAttr.value));
      // Only an assignment to the tag variable calls the change handler, so
      // nothing reads it when nothing assigns.
      onFinalizeReferences(() => {
        if (binding.assignments) {
          addReason(changeSlot, ALWAYS);
        }
      });
    } else {
      // An uncontrolled `<let>` keeps its state, yet its initializer re-runs and
      // keeps its reads (serialized) as any value does; an unread let drops it.
      tagExtra.initialValueKinds = initial
        ? getAllKinds(initial)
        : KIND_NULLISH;
    }
  },
  translate: {
    exit(tag) {
      const { node } = tag;
      // Nothing reads or assigns it and its value was dropped.
      if (node.extra?.dropped) {
        replaceWithStatements(tag);
        return;
      }
      const tagVar = node.var!;
      const { value, valueChange } = getKnownAttrValues(node);
      const section = getSection(tag);
      const binding = tagVar.extra!.binding!;

      // Nothing reads or assigns it, so it holds no slot.
      const unused = binding.pruned && !binding.assignments;

      if (isOutputDOM()) {
        const tagExtra = tag.node.extra;
        if (unused) {
          // Its impure values run only for what they do, inline as an unread
          // `<const>`'s.
          for (const expr of [value, valueChange]) {
            if (expr && !isPure(evaluate(expr))) {
              addValue(section, tagExtra, initValue(binding), expr);
            }
          }
          replaceWithStatements(tag);
          return;
        }

        const signal = initValue(binding, "_let");

        addValue(section, tagExtra, signal, value);

        if (valueChange) {
          signal.extraArgs = [valueChange];
        }

        signal.buildAssignment = (valueSection, assignedValue) => {
          if (valueChange || signalHasWork(signal)) {
            return t.callExpression(signal.identifier, [
              getScopeExpression(valueSection, signal.section),
              assignedValue,
            ]);
          }
        };
      } else {
        translateVar(tag, value || t.buildUndefinedNode(), "let");

        if (unused) {
          if (valueChange && !isPure(evaluate(valueChange))) {
            replaceWithStatements(tag, [t.expressionStatement(valueChange)]);
          }
        } else if (valueChange) {
          const handler = t.logicalExpression(
            "||",
            valueChange,
            t.buildUndefinedNode(),
          );
          const accessor = writeSlot(
            findSlot(binding, SlotKind.ChangeHandler),
            handler,
          );
          // A patch's fill reads whether the handler is set: a function always is.
          if (isPatch()) {
            getLetChanges(section).set(
              binding,
              accessor
                ? handler
                : valueChange.type === "FunctionExpression" ||
                    valueChange.type === "ArrowFunctionExpression"
                  ? t.numericLiteral(1)
                  : valueChange,
            );
          }
          // Named after the author's binding; other slots are described
          // generically by the serializer instead.
          if (accessor && !isOptimize()) {
            const { root, access } = getDebugAccess(binding, false, toAccess);
            setSectionDebugVar(
              section,
              accessor,
              `${root.name + access}Change`,
              root.loc,
            );
          }
        }
      }

      replaceWithStatements(tag);
    },
  },
  parseOptions: {
    openTagOnly: true,
  },
  types: runtimeInfo.name + "/tags/let.d.marko",
} as Tag;

function getEventHandlerHint(attr: t.MarkoAttribute, tagVar: t.LVal) {
  if (/^on[A-Z-]/.test(attr.name) && t.isIdentifier(tagVar)) {
    const { name } = tagVar;
    return `To act when \`${name}\` is assigned, keep its state in a second \`<let>\` and store it from \`valueChange\`: \`<let/_${name}=...>\` \`<let/${name}=_${name} valueChange(next) { _${name} = next; ... }>\`. A \`valueChange\` handler replaces the assignment, so \`${name}\` only changes if the handler stores \`next\`.`;
  }
}

// Written like a JS declaration (`let count = 0;` or `<let count=0>`).
function getDeclarationHint(attr: t.MarkoAttribute) {
  if (/^[A-Za-z_$][\w$]*$/.test(attr.name)) {
    return `To declare reactive state, the variable goes after a slash: \`<let/${attr.name}=...>\`. For a one time module level value, prefix a plain JavaScript statement with \`static\`.`;
  }
}
