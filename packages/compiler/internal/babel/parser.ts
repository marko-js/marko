// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./modules.d.ts" />

// Babel's parser alone, for tools that parse a template's scripts without compiling it, with the
// compiler's `VISITOR_KEYS` (Marko's node types too), which the published build holds as data,
// so walking what the parser gives loads no `@babel/types`.
export { parse, parseExpression } from "@babel/parser";
export { VISITOR_KEYS } from "@babel/types";
