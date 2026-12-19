// The compiler's own view of `@marko/compiler/internal/babel/legacy`, as
// `internal-babel.d.ts` is of `@marko/compiler/internal/babel`.
import type {
  BabelFileResult,
  TransformOptions as BabelTransformOptions,
} from "@babel/core";

export { createConfigItem } from "@babel/core";

/** Babel's options, where `inputSourceMap` also takes `false` (none), as Babel does. */
type TransformOptions = Omit<BabelTransformOptions, "inputSourceMap"> & {
  inputSourceMap?: BabelTransformOptions["inputSourceMap"] | false;
};
export declare const transformSync: (
  code: string,
  opts?: TransformOptions,
) => BabelFileResult | null;
export declare const transformAsync: (
  code: string,
  opts?: TransformOptions,
) => Promise<BabelFileResult | null>;
