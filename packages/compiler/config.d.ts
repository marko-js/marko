type EntryKind = "page" | "load";
declare const Config: {
  /** `"hydrate"` is deprecated; Marko 6 resumes rather than hydrates. Prefer `output: "dom", entry: "page"` for new page entries, noting that unlike `"hydrate"` it also enables taglib translators. */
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
  /** Implemented by the Marko 5 (class API) translator only; currently inert under the Marko 6 translator. */
  writeVersionComment?: boolean;
  /** Implemented by the Marko 5 (class API) translator only; currently inert under the Marko 6 translator. */
  ignoreUnrecognizedTags?: boolean;
  sourceMaps?: boolean | "inline" | "both";
  translator?: any;
  fileSystem?: Pick<
    typeof import("fs"),
    "statSync" | "readFileSync" | "readdirSync"
  > & {
    /** Resolves links in an installed package's path; without it, paths are kept as found. */
    realpathSync?(path: string): string;
  };
  modules?: "esm" | "cjs";
  resolveVirtualDependency?:
    | ((
        filename: string,
        dep: { virtualPath: string; code: string; map?: any },
      ) => string | undefined | null)
    | null;
  hydrateIncludeImports?: RegExp | ((request: string) => boolean);
  /** Implemented by the Marko 5 (class API) translator only; currently inert under the Marko 6 translator. */
  hydrateInit?: boolean;
  optimize?: boolean;
  optimizeKnownTemplates?: string[];
  /** Overrides the default template id (the root-relative, percent-encoded path). */
  getTemplateId?(request: string): string;
  /**
   * Share analysis across outputs, including different `entry` and `ast` settings.
   * Use separate caches when options affecting parsing through analysis differ.
   */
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
