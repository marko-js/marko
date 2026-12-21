import type { OutputOptions } from "./internal/translator";

type EntryKind = "page" | "load";
declare const Config: {
  /** `"hydrate"` is deprecated; Marko 6 resumes rather than hydrates. Prefer `output: "dom", entry: "page"` for new page entries. */
  output?: "html" | "dom" | "migrate" | "source" | "hydrate";
  /** Compiles a page or lazy-load entry instead of a module; requires `linkAssets`. */
  entry?: EntryKind;
  /** Enables the patch protocol: pages patched in place across navigations.
   * @experimental The protocol and its API may change in a minor release. */
  patches?: boolean;
  /** Links page and lazy-load assets through `runtime`'s `flush`, which a page entry installs as it
   * evaluates; an integration must render templates only after a page entry module has loaded. */
  linkAssets?: {
    runtime: string;
    onAsset(kind: EntryKind, file: string, id: string): void;
  };
  errorRecovery?: boolean;
  applyFixes?: Map<number, unknown>;
  stripTypes?: boolean;
  runtimeId?: string | null;
  ast?: boolean;
  code?: boolean;
  /** @deprecated Only legacy Class builds can emit a compiler version comment. */
  writeVersionComment?: boolean;
  /** @deprecated Only legacy Class builds can ignore unrecognized tags. */
  ignoreUnrecognizedTags?: boolean;
  sourceMaps?: boolean | "inline" | "both";
  translator?: any;
  /** What the compiler reads files through; Node's `fs` is one. */
  fileSystem?: OutputOptions["fileSystem"];
  modules?: "esm" | "cjs";
  resolveVirtualDependency?: OutputOptions["resolveVirtualDependency"];
  hydrateIncludeImports?: OutputOptions["hydrateIncludeImports"];
  /** Implemented by the Marko 5 (class API) translator only; currently inert under the Marko 6 translator. */
  hydrateInit?: boolean;
  optimize?: boolean;
  optimizeKnownTemplates?: readonly string[];
  /** The default cache is process-wide. Share caches across outputs only when parsing
   * and analysis options match, including `optimizeKnownTemplates` and `runtimeId`. */
  cache?: Map<unknown, unknown>;
  hot?: boolean;
  /** @deprecated Marko 5 (class API) only; currently inert under Marko 6. */
  meta?: boolean;
  babelConfig?: {
    ast?: boolean | null;
    code?: boolean | null;
    comments?: boolean | null;
    compact?: boolean | "auto" | null;
    caller?: { name?: string; [x: string]: unknown };
    minified?: boolean | null;
    [x: string]: unknown;
  };
};

export = Config;
