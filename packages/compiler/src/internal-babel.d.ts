import type { codeFrameColumns as baseCodeFrameColumns } from "@babel/code-frame";
// The compiler's own view of `@marko/compiler/internal/babel`, which its
// `tsconfig.json` maps the module to: its exports (never one it lacks), typed
// with Marko's Babel types (the ones `@marko/compiler` publishes). The
// published `index.ts` stubs Babel's packages instead, so that its consumers
// need none of Babel's typings. Babel's other types come straight from its
// packages, with `import type`.
import type { GeneratorOptions, GeneratorResult } from "@babel/generator";

import type * as MarkoTypes from "../babel-types";
import type baseTraverse from "../dist/traverse";

export { parse, parseExpression } from "@babel/parser";
export { NodePath } from "../dist/traverse";
export * as types from "../babel-types";

/** Babel's code frame, which also takes the first line's number (`startLine`). */
export declare const codeFrameColumns: (
  rawLines: string,
  location: Parameters<typeof baseCodeFrameColumns>[1],
  options?: Parameters<typeof baseCodeFrameColumns>[2] & { startLine?: number },
) => string;

/** `traverse`, with its internal last argument, which visits `parent` itself too. */
export declare const traverse: typeof baseTraverse &
  (<S>(
    parent: MarkoTypes.Node,
    opts: MarkoTypes.TraverseOptions<S>,
    scope: MarkoTypes.Scope,
    state: S,
    parentPath: MarkoTypes.NodePath,
    visitSelf: boolean,
  ) => void);

export declare const generator: (
  ast: MarkoTypes.Node,
  opts?: GeneratorOptions,
  code?: string,
) => GeneratorResult;

declare module "@babel/core" {
  /** What Marko's plugin adds to a compile's metadata. */
  interface BabelFileMetadata {
    marko: import("@marko/compiler").MarkoMeta;
  }
}
