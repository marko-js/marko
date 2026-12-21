// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./modules.d.ts" />

// `@babel/core`'s API, for `@marko/compiler`'s own compile: `internal/babel`
// leaves it out, so `@marko/compiler/core` never loads it.
export { createConfigItem, transformAsync, transformSync } from "@babel/core";
