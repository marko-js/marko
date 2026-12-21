import {
  assertNoArgs,
  assertNoParams,
  assertNoVar,
  type Tag,
} from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import { assertNoBodyContent, assertOnlyValueAttr } from "../util/assert";
import { ensureSection } from "../util/sections";
import { addSetupExpr } from "../util/setup-work";
import { addTagStatement } from "../util/signals";

export const { analyze, translate } = {
  analyze(tag) {
    assertNoArgs(tag);
    assertNoVar(tag);
    assertNoParams(tag);
    assertNoBodyContent(tag);
    const { valueAttr } = assertOnlyValueAttr(tag, true);

    addSetupExpr(ensureSection(tag), valueAttr.value);
  },
  translate: {
    exit(tag) {
      addTagStatement(
        tag,
        t.expressionStatement(
          t.callExpression(
            t.memberExpression(t.identifier("console"), t.identifier("log")),
            [tag.node.attributes[0].value],
          ),
        ),
      );
    },
  },
} as Tag;
