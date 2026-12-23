import { importNamed } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

/**
 * Writes the page's assets, unless an earlier call has. A page that never does
 * gets them ahead of its doctype, which puts browsers in quirks mode.
 */
export default function flushHead(file) {
  return t.expressionStatement(
    t.callExpression(
      importNamed(
        file,
        "marko/src/runtime/helpers/load-tag.js",
        "flushHead",
        "marko_flush_head",
      ),
      [t.identifier("out")],
    ),
  );
}
