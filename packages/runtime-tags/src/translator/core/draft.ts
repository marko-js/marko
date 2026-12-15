import { types as t } from "@marko/compiler";
import {
  assertNoArgs,
  assertNoParams,
  getProgram,
  type Tag,
} from "@marko/compiler/babel-utils";

import { ReservedId } from "../../common/types";
import {
  assertHasVar,
  assertIdentifierVar,
  assertNoBodyContent,
  assertNoSpreadAttrs,
  assertOnlyValueAttr,
} from "../util/assert";
import {
  type Binding,
  BindingType,
  reserveId,
  someAlias,
  someReadOf,
} from "../util/bindings";
import { isOutputDOM, isPatch } from "../util/marko-config";
import { getLetChanges } from "../util/patch/writers";
import { addReason } from "../util/reasons";
import {
  getAssignment,
  mergeReferences,
  onFinalizeReferences,
  setDerivedFrom,
  trackVarReferences,
} from "../util/references";
import { replaceWithStatements } from "../util/replace-with-statements";
import runtimeInfo from "../util/runtime-info";
import { getScopeExpression } from "../util/scope-read";
import { ensureSection, getSection } from "../util/sections";
import { addValue, initValue, signalHasWork } from "../util/signals";
import { ensureSlot } from "../util/slots";
import { ALWAYS } from "../util/sources";
import translateVar from "../util/translate-var";
import ConstTag from "./const";

const kAssigned = Symbol("<draft> assigned");
declare module "@marko/compiler/dist/types" {
  export interface MarkoTagExtra {
    [kAssigned]?: true;
  }
}

export default {
  analyze(tag: t.NodePath<t.MarkoTag>) {
    assertNoSpreadAttrs(tag);
    const { valueAttr } = assertOnlyValueAttr(tag, true);
    assertNoArgs(tag);
    assertNoParams(tag);
    assertNoBodyContent(tag);
    assertHasVar(tag, "For example: `<draft/title=input.title>`.");
    assertIdentifierVar(tag);
    // Nothing assigns it, so it only ever shows its value, as a `<const>` does.
    if (!getAssignment(tag.scope, (tag.node.var as t.Identifier).name)) {
      return ConstTag.analyze(tag);
    }

    // Assignable as a `<let>` is, and following its value as a controlled one does; the
    // client keeps its hold at the id where that one keeps its handler.
    const binding = trackVarReferences(tag, BindingType.let)!;
    const tagExtra = mergeReferences(ensureSection(tag), tag.node, [
      valueAttr.value,
    ]);
    setDerivedFrom(binding, tagExtra);
    tagExtra[kAssigned] = true;
    // A patch build ships it as a `<let>`, as if a handler assigned it.
    if (isPatch()) getProgram().node.extra.isInteractive = true;
    binding.followsValue = true;
    reserveId(binding, ReservedId.ChangeHandler);
    // An assignment after resume holds what the draft showed, so the server writes it
    // where anything reads the draft besides its assignments.
    onFinalizeReferences(() => {
      if (binding.assignments && someAlias(binding, isReadBesidesAssigned)) {
        addReason(ensureSlot(binding), ALWAYS);
      }
    });
  },
  translate: {
    exit(tag) {
      const { node } = tag;
      if (!node.extra?.[kAssigned]) {
        return ConstTag.translate.exit(tag);
      }
      const section = getSection(tag);

      if (isOutputDOM()) {
        const signal = initValue(node.var!.extra!.binding!, "_draft");
        addValue(
          section,
          node.extra,
          signal,
          (node.attributes[0] as t.MarkoAttribute).value,
        );
        signal.buildAssignment = (valueSection, assignedValue) => {
          if (signalHasWork(signal)) {
            return t.callExpression(signal.identifier, [
              getScopeExpression(valueSection, signal.section),
              assignedValue,
            ]);
          }
        };
      } else {
        translateVar(
          tag,
          (node.attributes[0] as t.MarkoAttribute).value,
          "let",
        );
        // A patch fills it in place, as it does a controlled `<let>` whose handler is set.
        if (isPatch()) {
          getLetChanges(section).set(
            node.var!.extra!.binding!,
            t.numericLiteral(1),
          );
        }
      }

      replaceWithStatements(tag);
    },
  },
  parseOptions: {
    openTagOnly: true,
  },
  types: runtimeInfo.name + "/tags/draft.d.marko",
} as Tag;

function isReadBesidesAssigned(binding: Binding) {
  return someReadOf(binding, (read) => read.extra.assignmentTo !== binding);
}
