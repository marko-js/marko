import { createHash } from "crypto";
import fs, { readFileSync } from "fs";
import path from "path";
import zlib from "zlib";

import * as compiler from "@marko/compiler";
import type { Template } from "@marko/runtime-tags/common/types";
import {
  build,
  type Plugin,
  type RolldownOutput,
  VERSION as rolldownVersion,
} from "rolldown";
import { minifySync } from "rolldown/utils";

import {
  importEvictable,
  importWithContext,
  type LoadFault,
} from "./import-with-context";

type RunDOM = typeof import("@marko/runtime-tags/dom").run;

const markoExt = ".marko";
const markoRe = /\.marko$/;
const pageExt = ".page.mjs";
const loadExt = ".load.mjs";
const csrExt = ".csr.mjs";
const entryRe = /\.marko\.(load|page|csr)?\.mjs$/;
const assetRuntimeId = "\0asset-runtime";
const assetRuntimeIdRe = /\0asset-runtime$/;
const virtualFilePrefix = "v:";
const virtualRe = /(?:^|\/)v:/;
// Test-only helpers (utils/resolve) are excluded from the measured bundle.
const testUtilRe = /[\\/]__tests__[\\/]utils[\\/]/;
const testUtilChunkName = "test-utils";
// Totals every chunk that holds only shared runtime, under one stable key
// (chunk file names for those follow the module graph and would churn).
const sharedChunkKey = "shared";
const runtimeEntryRe =
  /^@marko\/runtime-tags\/(?:debug\/)?(dom|html)(?:\/(.+)\.feat|\/(patch))?$/;
const featExt = ".feat.ts";
interface Diagnostic {
  type: string;
  label: string;
}

// A fixture's templates, and for a patch build the server's build and the
// headers of the patches it answers.
type ServerModule<T> = Record<keyof T, Template> &
  Partial<
    Pick<
      typeof import("../../html/patch"),
      "patchResponseHeaders" | "setPatchBuild"
    >
  >;

export async function createServerRunner<T extends Record<string, string>>(
  cwd: string,
  entries: T,
  config: compiler.Config,
  interop?: boolean,
  outName = config.optimize ? "optimize" : "debug",
): Promise<{
  assets: string;
  runServer(): Promise<ServerModule<T>>;
  disposeServer(): void;
  clientRunner?: (
    ctx: any,
    loadFault?: LoadFault,
  ) => Promise<{ template: Template; run: RunDOM }>;
  domBundle(): Promise<SnapshotResult>;
  htmlBundle(): Promise<SnapshotResult>;
  diagnostics: { id: string; items: Diagnostic[] }[];
}> {
  const optimize = !!config.optimize;
  const out = path.join(cwd, "dist", outName);
  const htmlOut = path.join(out, "html");
  const domOut = path.join(out, "dom");
  const entryNames = Object.keys(entries);
  const csrEntryId = optimize
    ? undefined
    : path.join(cwd, path.basename(entries[entryNames[0]])) + csrExt;
  const builds = createBuilds(
    cwd,
    entries,
    entryNames,
    csrEntryId,
    optimize,
    interop,
    config,
    htmlOut,
    domOut,
    outName === "plain",
  );
  const domResult = await builds.domBuilt;
  const htmlResult = await builds.htmlBuilt;
  builds.clearRefs();

  const csrFileName =
    csrEntryId &&
    domResult.output.find((c) => c.type === "chunk" && c.name === "csr")
      ?.fileName;
  const clientRunner = csrFileName
    ? (
        ctx: any,
        loadFault?: LoadFault,
      ): Promise<{ template: Template; run: RunDOM }> =>
        importWithContext(
          path.join(domOut, csrFileName),
          { browser: true },
          ctx,
          loadFault,
        )
    : undefined;

  let server: Promise<ServerModule<T>> | undefined;
  return {
    assets: domOut,
    // Memoized so server module state lives across a fixture's renders, as on
    // a real server; disposed by the fixture teardown because mocha's suite
    // graph can retain this runner for the whole run.
    runServer: () =>
      (server ||= importEvictable<ServerModule<T>>(
        path.join(htmlOut, "main.mjs"),
      )),
    disposeServer: () => {
      server = undefined;
    },
    clientRunner,
    domBundle: () => buildSnapshot(domResult, cwd, optimize),
    htmlBundle: () => buildSnapshot(htmlResult, cwd),
    diagnostics: [...builds.diagnosticsByFile].map(([id, items]) => ({
      id,
      items,
    })),
  };
}

// Rolldown's native binding keeps global handles to every function handed to
// `build()` beyond close(), and each function object pins its defining
// scope's context. Everything that flows into `build()` is therefore created
// in this activation — never the runner scope holding the awaited outputs —
// and `clearRefs` empties the heavy captures once the builds settle.
function createBuilds(
  cwd: string,
  entries: Record<string, string>,
  entryNames: string[],
  csrEntryId: string | undefined,
  optimize: boolean,
  interop: boolean | undefined,
  config: compiler.Config,
  htmlOut: string,
  domOut: string,
  oracle: boolean,
) {
  const virtual = virtualPlugin(cwd);
  const domEntry = entryPlugin();
  const compileOpts: compiler.Config = {
    ...config,
    cache: new Map(),
    resolveVirtualDependency: virtual.resolveVirtualDependency,
    linkAssets: {
      runtime: assetRuntimeId,
      onAsset(kind, file, id) {
        domEntry.add(id, file + (kind === "load" ? loadExt : pageExt));
      },
    },
  };

  // Collected from the existing html-build compiles (no extra compile).
  const diagnosticsByFile = new Map<string, Diagnostic[]>();
  const collectDiagnostics = (id: string, diagnostics: Diagnostic[]) => {
    if (diagnostics.length) diagnosticsByFile.set(id, diagnostics);
  };

  const domBuiltBox: { promise?: Promise<RolldownOutput> } = {};
  const styledLoads = new Set<string>();
  const domBuilt = build({
    cwd,
    ...(csrEntryId ? { input: { csr: csrEntryId } } : {}),
    platform: "browser",
    treeshake: optimize,
    experimental: { nativeMagicString: true, attachDebugInfo: "none" },
    transform: { define: { MARKO_DEBUG: String(!optimize) } },
    moduleTypes: { ".css": "text" },
    plugins: [
      virtual.plugin,
      domEntry.plugin,
      styledLoadsPlugin(styledLoads),
      !optimize && externalRuntimePlugin(false, oracle),
      optimize && remapDebugPlugin(),
      optimize && interop && remapDistPlugin(),
      markoPlugin({ ...compileOpts, output: "dom" }),
      {
        name: "dom-entry",
        resolveId: {
          filter: { id: entryRe },
          handler: (id) => path.resolve(cwd, id),
        },
        load: {
          filter: { id: entryRe },
          handler(id) {
            const file = id.replace(entryRe, markoExt);
            const kind = entryRe.exec(id)![1];
            if (kind === "csr") {
              return `export { default as template } from "./${path.basename(file)}";\n${
                interop
                  ? `import { run as _run } from "@marko/runtime-tags/dom";
import { ___componentLookup } from "marko/src/node_modules/@internal/components-util";
export function run() { _run(); Object.values(___componentLookup).forEach((c) => c.update()); };`
                  : `export { run } from "@marko/runtime-tags/dom";`
              }`;
            }

            const isPage = kind === "page";
            const { code } = compiler.compileFileSync(file, {
              ...compileOpts,
              output: "dom",
              entry: isPage ? "page" : "load",
              sourceMaps: false,
            });

            return isPage
              ? code +
                  `\nimport { run as _run } from "@marko/runtime-tags/dom"\n${
                    compileOpts.patches
                      ? `import { patch as _patch } from "@marko/runtime-tags/dom/patch"\nglobalThis.patch=_patch;\n`
                      : ""
                  }${
                    interop
                      ? `import { ___componentLookup } from "marko/src/node_modules/@internal/components-util"\nglobalThis.run=()=>{ _run(); Object.values(___componentLookup).forEach((c) => c.update())}`
                      : `globalThis.run=_run`
                  }`
              : code;
          },
        },
      },
    ],
    output: {
      dir: domOut,
      cleanDir: true,
      sourcemap: true,
      sourcemapExcludeSources: true,
      chunkFileNames: "[name].mjs",
      // Split test-only helpers into their own chunk: still imported at runtime
      // (same realm, so behavior is unchanged) but skipped by buildSnapshot.
      manualChunks: (id) =>
        testUtilRe.test(id) ? testUtilChunkName : undefined,
    },
  });
  domBuiltBox.promise = domBuilt;
  const htmlBuilt = build({
    cwd,
    input: {
      main: virtual.toVirtualFile(
        path.join(cwd, "main.mjs"),
        entryNames
          .map(
            (name) =>
              `export { default as ${name} } from "${entries[name] + pageExt}";`,
          )
          .join("\n") +
          (config.patches
            ? `\nexport { patchResponseHeaders, setPatchBuild } from "@marko/runtime-tags/html/patch";`
            : ""),
      ),
    },
    platform: "node",
    treeshake: optimize,
    transform: { define: { MARKO_DEBUG: String(!optimize) } },
    moduleTypes: { ".css": "text" },
    experimental: { nativeMagicString: true, attachDebugInfo: "none" },
    plugins: [
      virtual.plugin,
      externalRuntimePlugin(optimize),
      optimize && remapDebugPlugin(),
      optimize && interop && remapDistPlugin(),
      markoPlugin({ ...compileOpts, output: "html" }, collectDiagnostics),
      {
        name: "html-entry",
        resolveId: {
          filter: { id: entryRe },
          handler: (id) => path.resolve(cwd, id),
        },
        load: {
          filter: { id: entryRe },
          handler(id) {
            const file = id.replace(entryRe, markoExt);
            const { code, meta } = compiler.compileFileSync(file, {
              ...compileOpts,
              output: "html",
              entry: "page",
              sourceMaps: false,
            });
            collectDiagnostics(file, (meta.diagnostics ?? []) as Diagnostic[]);
            return code;
          },
        },
      },
      {
        name: "asset-runtime",
        buildEnd: domEntry.end,
        resolveId: {
          filter: { id: assetRuntimeIdRe },
          handler: (id) => id,
        },
        load: {
          filter: { id: assetRuntimeIdRe },
          handler: () => `export function flush(g, type, asset) {
  const a = __MARKO_MANIFEST__[asset]?.[type] ?? "";
  return a;
}`,
        },
      },
    ],
    output: {
      dir: htmlOut,
      cleanDir: true,
      sourcemap: true,
      sourcemapExcludeSources: true,
      entryFileNames: "[name].mjs",
      // `renderChunk` returning code without a map discards every mapping
      // rolldown accumulated, leaving bundled modules unattributable.
      footer: async () => {
        const { output } = await domBuiltBox.promise!;
        const manifest: {
          [entry: string]: {
            block?: string;
            defer?: string;
          };
        } = {};

        for (const chunk of output) {
          if (chunk.type === "chunk" && chunk.isEntry && chunk.facadeModuleId) {
            const id = domEntry.get(chunk.facadeModuleId);
            if (
              id &&
              Object.values(chunk.modules).some((m) => m.renderedLength > 0)
            )
              manifest[id] = {
                // A lazy entry's styles block rendering, as an integration links them.
                block: styledLoads.has(chunk.facadeModuleId)
                  ? `<link rel=stylesheet href="${chunk.fileName.replace(/\.mjs$/, ".css")}">`
                  : undefined,
                defer: `<script async type=module src="${chunk.fileName}"></script>`,
              };
          }
        }
        return `;var __MARKO_MANIFEST__=${JSON.stringify(manifest)}`;
      },
    },
  });

  return {
    domBuilt,
    htmlBuilt,
    diagnosticsByFile,
    clearRefs() {
      domBuiltBox.promise = undefined;
      (compileOpts.cache as Map<unknown, unknown>).clear();
    },
  };
}

interface SnapshotResult {
  snapshot: string;
  sizes: Record<string, ChunkSizes | Sizes> | undefined;
}
export interface ChunkSizes {
  total: Sizes;
  files: Record<string, number>;
}
async function buildSnapshot(
  result: RolldownOutput,
  cwd: string,
  includeSizes?: boolean,
): Promise<SnapshotResult> {
  const parts: string[] = [];
  const sizes: Record<string, ChunkSizes | Sizes> | undefined = includeSizes
    ? {}
    : undefined;
  let shared: Sizes | undefined;
  for (const chunk of result.output) {
    if (!("code" in chunk) || !chunk.code) continue;
    const { modules } = chunk;
    const files: Record<string, number> = {};
    let fixtureCode = "";
    for (const id in modules) {
      if (!id.startsWith(cwd) || entryRe.test(id)) continue;
      const { code, renderedLength } = modules[id];
      if (!renderedLength) continue;
      const relId = path.relative(cwd, id);
      const modCode = stripModuleCode(code);
      if (!modCode) continue;
      if (fixtureCode) fixtureCode += "\n\n";
      fixtureCode += `// ${relId}\n${modCode}`;
      if (sizes) files[relId] = renderedLength;
    }
    // A chunk with no fixture module has no snapshot, but it is still
    // shipped: runtime that moves between a shared chunk and an entry would
    // otherwise read as a size change with no total to check it against.
    if (!fixtureCode) {
      if (sizes && chunk.name !== testUtilChunkName) {
        const chunkSizes = await getMinifiedSizes(chunk.code);
        if (chunk.isEntry) {
          sizes[chunk.fileName] = chunkSizes;
        } else {
          shared = shared
            ? {
                min: shared.min + chunkSizes.min,
                brotli: shared.brotli + chunkSizes.brotli,
              }
            : chunkSizes;
        }
      }
      continue;
    }
    parts.push(fixtureCode);
    if (sizes) {
      const total = await getMinifiedSizes(chunk.code);
      sizes[chunk.fileName] =
        Object.keys(files).length === 1 ? total : { total, files };
    }
  }
  if (sizes && shared) sizes[sharedChunkKey] = shared;
  return { snapshot: parts.length ? `${parts.join("\n\n")}\n` : "", sizes };
}

function getMinifiedSizes(code: string) {
  const { code: minified } = minifySync("bundle.js", code, {
    compress: true,
    codegen: true,
    mangle: true,
    module: true,
  });
  return getSizes(minified);
}

export interface Sizes {
  min: number;
  brotli: number;
}
export async function getSizes(str: string): Promise<Sizes> {
  return {
    min: Buffer.byteLength(str),
    brotli: Buffer.byteLength(await brotli(str)),
  };
}

function virtualPlugin(cwd: string): {
  toVirtualFile(id: string, code: string): string;
  resolveVirtualDependency: NonNullable<
    compiler.Config["resolveVirtualDependency"]
  >;
  plugin: Plugin;
} {
  const modules = new Map<string, string>();
  const withPrefix = (id: string) => {
    const baseStart = id.lastIndexOf("/") + 1;
    if (!baseStart) return virtualFilePrefix + id;
    return id.slice(0, baseStart) + virtualFilePrefix + id.slice(baseStart);
  };
  return {
    toVirtualFile(file, code) {
      const id = withPrefix(path.relative(cwd, file));
      modules.set(id, code);
      return id;
    },
    resolveVirtualDependency(from, { code, virtualPath }) {
      const id = path.relative(
        cwd,
        path.resolve(from, "..", withPrefix(virtualPath)),
      );
      modules.set(id, code);
      return id;
    },
    plugin: {
      name: "virtual",
      resolveId: {
        filter: { id: virtualRe },
        handler: (id) => modules.has(id) && path.resolve(cwd, id),
      },
      load: {
        filter: { id: virtualRe },
        handler(id) {
          const code = modules.get(path.relative(cwd, id));
          if (code === undefined) return;
          if (/\.[cm]?js$/.test(id)) return code;
          return { code, moduleType: "text" };
        },
      },
    },
  };
}

// Only the optimize dom bundle is measured, so every other build links one
// shared runtime instead of re-emitting it into each fixture.
function externalRuntimePlugin(optimize: boolean, oracle = false): Plugin {
  return {
    name: "external-runtime",
    resolveId: {
      filter: { id: runtimeEntryRe },
      async handler(id) {
        // The import's own kind wins over the bundle's, so an html bundle can
        // link dom `*.feat` assets.
        const [, importKind, feature, patch] = runtimeEntryRe.exec(id)!;
        const dir = await prebuiltRuntime(
          importKind as "dom" | "html",
          optimize,
        );
        return {
          id: path.join(
            dir,
            feature
              ? `${feature}.feat.mjs`
              : patch
                ? "patch.mjs"
                : oracle && importKind === "dom"
                  ? "oracle.mjs"
                  : "runtime.mjs",
          ),
          external: true,
        };
      },
    },
  };
}

// The `*.feat` modules enable behavior by reassigning the runtime's own
// bindings, so they are entries of that bundle rather than fixture copies.
const prebuiltRuntimes = new Map<string, Promise<string>>();
function prebuiltRuntime(kind: "dom" | "html", optimize: boolean) {
  const variant = optimize ? `${kind}-optimize` : kind;
  let built = prebuiltRuntimes.get(variant);
  if (!built) {
    prebuiltRuntimes.set(variant, (built = buildRuntime(kind, optimize)));
  }
  return built;
}

// Keyed by the runtime source, so every worker and every later run shares one
// build (and coverage can remap it after the run); stale keys are swept.
async function buildRuntime(kind: "dom" | "html", optimize: boolean) {
  const root = path.join(import.meta.dirname, "..", "dist");
  const key = runtimeSourceKey();
  const dir = path.join(root, `${optimize ? `${kind}-optimize` : kind}-${key}`);
  fs.mkdirSync(root, { recursive: true });
  for (const entry of fs.readdirSync(root)) {
    if (!entry.includes(key)) {
      fs.rmSync(path.join(root, entry), { force: true, recursive: true });
    }
  }
  if (fs.existsSync(dir)) return dir;

  const srcDir = path.join(import.meta.dirname, "../..");
  const input: Record<string, string> = {
    runtime: path.join(srcDir, `${kind}.ts`),
  };
  if (!optimize && kind === "dom")
    input.oracle = path.join(import.meta.dirname, "oracle.ts");
  // A patch build's entry shares its runtime's chunk.
  input.patch = path.join(srcDir, kind, "patch.ts");
  for (const file of fs.globSync(`**/*${featExt}`, {
    cwd: path.join(srcDir, kind),
  })) {
    input[file.slice(0, -3).replaceAll(path.sep, "/")] = path.join(
      srcDir,
      kind,
      file,
    );
  }
  const tmp = `${dir}.${process.pid}`;
  await build({
    input,
    platform: kind === "dom" ? "browser" : "node",
    treeshake: false,
    plugins: [optimize && remapDebugPlugin()],
    experimental: { nativeMagicString: true },
    transform: { define: { MARKO_DEBUG: String(!optimize) } },
    output: {
      dir: tmp,
      entryFileNames: "[name].mjs",
      chunkFileNames: "[name].mjs",
      sourcemap: true,
      sourcemapExcludeSources: true,
    },
  });
  try {
    fs.renameSync(tmp, dir);
  } catch {
    // Another worker finished the same build first.
    fs.rmSync(tmp, { force: true, recursive: true });
  }
  return dir;
}

let sourceKey: string | undefined;
function runtimeSourceKey() {
  if (!sourceKey) {
    const hash = createHash("sha1")
      .update(rolldownVersion)
      .update(fs.readFileSync(path.join(import.meta.dirname, "oracle.ts")));
    const srcDir = path.join(import.meta.dirname, "../..");
    // Pruned rather than filtered: workers sweep and rename under
    // `__tests__/dist` concurrently, and a walk into it can hit ENOENT.
    for (const file of fs.globSync("**/*.ts", {
      cwd: srcDir,
      exclude: (name) => name === "__tests__" || name === "translator",
    })) {
      hash.update(file).update(fs.readFileSync(path.join(srcDir, file)));
    }
    sourceKey = hash.digest("hex").slice(0, 12);
  }
  return sourceKey;
}

function remapDebugPlugin(): Plugin {
  const debugRe = /\.debug\./;
  return {
    name: "production-accessor",
    load: {
      filter: { id: debugRe },
      handler: (id) => readFileSync(id.replace(debugRe, "."), "utf8"),
    },
  };
}

function remapDistPlugin(): Plugin {
  const distRe = /^marko\/dist\//;
  return {
    name: "remap-marko-dist",
    resolveId: {
      filter: { id: distRe },
      handler(id) {
        return this.resolve(id.replace(distRe, "marko/src/"));
      },
    },
    // runtime-class src files use "MARKO_DEBUG" (string literal) as an if-condition
    // that babel inlines to true/false when building dist. Since we're bypassing
    // dist and loading src directly, we substitute the value ourselves.
    transform: {
      filter: { id: /\/runtime-class\/src\// },
      handler(code, _id, meta) {
        if (!code.includes('"MARKO_DEBUG"')) return;
        return { code: meta.magicString!.replaceAll('"MARKO_DEBUG"', "false") };
      },
    },
  };
}

function markoPlugin(
  config: compiler.Config,
  onDiagnostics?: (id: string, diagnostics: Diagnostic[]) => void,
): Plugin {
  return {
    name: "marko",
    load: {
      filter: { id: markoRe },
      handler(id) {
        const { code, map, meta } = compiler.compileFileSync(id, config);
        onDiagnostics?.(id, (meta.diagnostics ?? []) as Diagnostic[]);
        return { code, map };
      },
    },
  };
}

function entryPlugin(): {
  end(): void;
  get(id: string): string | undefined;
  add(name: string, id: string): void;
  plugin: Plugin;
} {
  const end = Promise.withResolvers<void>();
  const seen = new Map<string, string>();
  let emit: undefined | ((id: string) => void);
  let last: undefined | string;

  return {
    end: end.resolve,
    get: (id) => (id ? seen.get(id) : undefined),
    add(name, id) {
      if (seen.has(id)) return;
      seen.set(id, name);
      emit?.(id);
      last = id;
    },
    plugin: {
      name: "entries",
      buildStart() {
        emit = (id) => this.emitFile({ type: "chunk", id });
        seen.keys().forEach(emit);
        emit("\0");
      },
      resolveId: {
        filter: { id: /^\0$/ },
        async handler() {
          await end.promise;
          if (last) return this.resolve(last);
          this.error("No entries added");
        },
      },
    },
  };
}

// Collects the lazy entries whose template imports a stylesheet, directly or
// through its static imports; lazy tags it loads in turn bring their own.
function styledLoadsPlugin(styledLoads: Set<string>): Plugin {
  return {
    name: "styled-loads",
    buildEnd() {
      for (const entry of this.getModuleIds()) {
        if (!entry.endsWith(loadExt)) continue;
        const seen = new Set<string>();
        const pending = [entry.slice(0, -loadExt.length)];
        for (let id; (id = pending.pop());) {
          if (seen.has(id)) continue;
          seen.add(id);
          if (id.endsWith(".css")) {
            styledLoads.add(entry);
            break;
          }
          const info = this.getModuleInfo(id);
          if (info) pending.push(...info.importedIds);
        }
      }
    },
  };
}

function brotli(src: string): Promise<Buffer> {
  return new Promise((resolve, reject) =>
    zlib.brotliCompress(src, (error, result) =>
      error ? reject(error) : resolve(result),
    ),
  );
}

function stripModuleCode(code: string | null) {
  return (
    code &&
    code
      .replace(
        /\b(?:export\s*\{[^}]*\}|import\s*(?:(?:\{[^}]*\}|[^"'\n{]*)\s*from\s*)?(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'));?/gm,
        "",
      )
      .replace(/\n{2,}/g, "\n")
      .trim()
  );
}

export async function getOracle(context: object) {
  const file = path.join(await prebuiltRuntime("dom", false), "oracle.mjs");
  return importWithContext<typeof import("./oracle")>(
    file,
    { browser: true },
    context,
  );
}
