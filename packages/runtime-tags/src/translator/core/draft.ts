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
import { ensureSection, getSection } from "../util/sections";
import { addValue, initValue } from "../util/signals";
import { ensureSlot } from "../util/slots";
import { ALWAYS } from "../util/sources";
import translateVar from "../util/translate-var";
import ConstTag from "./const";

export default {
  analyze(tag: t.NodePath<t.MarkoTag>) {
    assertNoSpreadAttrs(tag);
    const { valueAttr } = assertOnlyValueAttr(tag, true);
    assertNoArgs(tag);
    assertNoParams(tag);
    assertNoBodyContent(tag);
    assertHasVar(tag, "For example: `<draft/title=input.title>`.");
    assertIdentifierVar(tag);
    if (!getAssignment(tag.scope, (tag.node.var as t.Identifier).name)) {
      return ConstTag.analyze(tag);
    }

    const binding = trackVarReferences(tag, BindingType.let)!;
    const tagExtra = mergeReferences(ensureSection(tag), tag.node, [
      valueAttr.value,
    ]);
    setDerivedFrom(binding, tagExtra);
    if (isPatch()) getProgram().node.extra.isInteractive = true;
    binding.followsValue = true;
    // A draft keeps its hold where a controlled `<let>` keeps its change handler.
    reserveId(binding, ReservedId.ChangeHandler);
    // A failed act restores the value shown before the edit, even after resume.
    onFinalizeReferences(() => {
      if (binding.assignments && someAlias(binding, isReadBesidesAssigned)) {
        addReason(ensureSlot(binding), ALWAYS);
      }
    });
  },
  translate: {
    exit(tag) {
      const { node } = tag;
      const binding = node.var!.extra?.binding;
      if (!binding?.followsValue) {
        return ConstTag.translate.exit(tag);
      }
      const section = getSection(tag);
      const value = node.attributes[0].value;

      if (isOutputDOM()) {
        addValue(section, node.extra, initValue(binding, "_draft"), value);
      } else {
        translateVar(tag, value, "let");
        // A patch updates the source even while the draft holds an edit.
        if (isPatch()) {
          getLetChanges(section).set(binding, t.numericLiteral(1));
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
