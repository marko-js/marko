import * as t from "@marko/compiler/types";

export default function write(method, ...args) {
  return t.expressionStatement(
    t.callExpression(
      t.memberExpression(t.identifier("out"), t.identifier(method)),
      args,
    ),
  );
}
