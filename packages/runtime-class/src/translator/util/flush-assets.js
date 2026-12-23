import { importNamed } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

/** Calls a runtime helper which writes the page's assets, unless they are written. */
export default function flushAssets(file, helper) {
  return t.expressionStatement(
    t.callExpression(
      importNamed(
        file,
        "marko/src/runtime/helpers/load-tag.js",
        helper,
        `marko_${helper}`,
      ),
      [t.identifier("out")],
    ),
  );
}
