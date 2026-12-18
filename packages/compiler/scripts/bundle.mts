import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

import { build, type ChunkingContext, type Plugin } from "rolldown";

const require = createRequire(import.meta.url);
const cwd = path.join(import.meta.dirname, "..");
const srcDir = path.join(cwd, "src") + path.sep;
const legacyDir = path.join(srcDir, "legacy") + path.sep;

// Drop what a previous build left behind so it can't ship in the tarball —
// notably the per-file output of the old babel build, which included the
// `dist/babel-utils/index.js` this package no longer points at. The `.d.ts`
// files and `types.(m)js` are written by `build-babel-types` during `prepare`,
// well before this runs, so they are kept.
const distDir = path.join(cwd, "dist");
if (fs.existsSync(distDir)) {
  for (const entry of fs.readdirSync(distDir, { withFileTypes: true })) {
    if (entry.isFile() && /\.d\.ts$|^types\.m?js$/.test(entry.name)) continue;
    fs.rmSync(path.join(distDir, entry.name), { recursive: true, force: true });
  }
}

const bundled =
  /^(?:entities|relative-import-path|@marko\/compiler\/babel-utils)(?:\/|$)/;

// @babel/core reads this version to decide whether to suggest upgrading, in the
// catch block that reports a failed `.cts` config load. The preset itself is an
// optional dependency babel `require`s inside a `try`, so bundlers treat it as
// optional — but this read is in a `catch`, so an unresolved specifier here is a
// hard error for anyone bundling the compiler. Stub the version rather than
// pulling the preset in: the value only gates a suggestion, and reporting the
// threshold keeps it quiet so the real config error surfaces.
const PRESET_TS_PKG = "@babel/preset-typescript/package.json";
const presetTypeScriptVersionStub = {
  name: "stub-preset-typescript-version",
  resolveId(id: string) {
    return id === PRESET_TS_PKG ? `\0${PRESET_TS_PKG}` : null;
  },
  load(id: string) {
    return id === `\0${PRESET_TS_PKG}` ? '{ "version": "7.21.4" }' : null;
  },
};

// Marko's parser options only ever enable `objectRestSpread`, `classProperties`
// and `typescript`. The parser keeps its syntax plugins in one object literal
// that is indexed by name, so nothing can tree-shake the rest; stubbing the
// entries makes those mixins unreachable and DCE drops them.
const UNUSED_PARSER_PLUGINS = [
  "estree",
  "jsx",
  "flow",
  "v8intrinsic",
  "placeholders",
];
const REGISTRY =
  "const mixinPlugins = {\n  estree,\n  jsx,\n  flow,\n  typescript,\n  v8intrinsic,\n  placeholders\n};";
const pruneParserPlugins = {
  name: "prune-parser-plugins",
  transform(code: string, id: string) {
    if (!id.includes("@babel/parser")) return null;
    if (!code.includes(REGISTRY)) {
      throw new Error(
        "prune-parser-plugins: @babel/parser mixin registry not found; the pruning is stale",
      );
    }
    const stubs = UNUSED_PARSER_PLUGINS.map(
      (name) =>
        `  ${name}: () => { throw new Error("@marko/compiler: Babel's '${name}' parser plugin is not bundled."); },`,
    ).join("\n");
    return code.replace(
      REGISTRY,
      `const mixinPlugins = {\n${stubs}\n  typescript,\n  placeholders\n};`,
    );
  },
};

// Babel's 122 helpers sit in one table indexed by name: traverse asks for `newArrowCheck`,
// a project's own CommonJS plugin for the interop pair. One dropped but asked for fails.
const USED_HELPERS = new Set([
  "interopRequireDefault",
  "interopRequireWildcard",
  "newArrowCheck",
]);
const pruneHelpers = {
  name: "prune-helpers",
  transform(code: string, id: string) {
    if (
      !id.includes("@babel/helpers") ||
      !id.endsWith("helpers-generated.js")
    ) {
      return null;
    }

    // The table is split across an object literal and an `Object.assign` that
    // tops it up, so both get the same treatment.
    let total = 0;
    const out = code.replace(
      /(\{\n  __proto__: null,|Object\.assign\(helpers, \{)([\s\S]*?)(\n\}\);|\n\};)/g,
      (whole, head: string, body: string, tail: string) => {
        const entry = /\n  ([A-Za-z_$][\w$]*): helper\(/g;
        const marks: [string, number][] = [];
        for (let m = entry.exec(body); m; m = entry.exec(body)) {
          marks.push([m[1], m.index]);
        }
        if (!marks.length) return whole;
        total += marks.length;
        let kept = "";
        for (let i = 0; i < marks.length; i++) {
          const to = i + 1 < marks.length ? marks[i + 1][1] : body.length;
          if (USED_HELPERS.has(marks[i][0]))
            kept += body.slice(marks[i][1], to);
        }
        return head + kept + tail;
      },
    );

    if (total < 100) {
      throw new Error(
        `prune-helpers: found ${total} helpers, expected the full table; the pruning is stale`,
      );
    }
    for (const name of USED_HELPERS) {
      if (!out.includes(`\n  ${name}: helper(`)) {
        throw new Error(`prune-helpers: dropped ${name}, which is still used`);
      }
    }
    return out;
  },
};

// `internal/babel/parser` re-exports `@babel/types`' `VISITOR_KEYS`; built, it holds them as
// data, taken from the `@babel/types` this build bundles, so the parser entry loads no
// `@babel/types`.
const parserEntry = path.join(cwd, "internal/babel/parser.ts");
const visitorKeysId = "\0visitor-keys";
const inlineVisitorKeys: Plugin = {
  name: "inline-visitor-keys",
  resolveId(id, importer) {
    return id === "@babel/types" && importer === parserEntry
      ? visitorKeysId
      : null;
  },
  load(id) {
    if (id !== visitorKeysId) return null;
    const keys: Record<string, string[]> = require("@babel/types").VISITOR_KEYS;
    // Node types are identifiers, so the keys need no quotes.
    let code = "export const VISITOR_KEYS = {";
    for (const type in keys) code += `${type}:${JSON.stringify(keys[type])},`;
    return code + "};";
  },
};

// Babel's shared chunks serve Node and browsers. Babel's `debug` logging is left out (its Node build
// loads `tty`, `util` and `os`), and `picocolors` takes its browser build where there is no
// `process`, which its Node build reads as it loads.
const debugId = "\0debug";
const picocolorsId = "\0picocolors";
const picocolorsDir = path.dirname(
  createRequire(require.resolve("@babel/code-frame")).resolve(
    "picocolors/package.json",
  ),
);
const nodeAndBrowser: Plugin = {
  name: "node-and-browser",
  resolveId(id) {
    // Keep the shared Babel chunks identical across platforms.
    if (id === path.join(picocolorsDir, "picocolors.js")) return id;
    return id === "debug" ? debugId : id === "picocolors" ? picocolorsId : null;
  },
  load(id) {
    if (id === debugId) {
      return "const debug = () => {};\ndebug.enabled = false;\nmodule.exports = () => debug;";
    }
    if (id === picocolorsId) {
      const file = (name: string) =>
        JSON.stringify(path.join(picocolorsDir, name));
      return `module.exports = typeof process === "undefined" ? require(${file("picocolors.browser.js")}) : require(${file("picocolors.js")});`;
    }
    return null;
  },
};

// What `@marko/compiler/project` loads, every module its entry imports wherever it lives, gets a
// chunk of its own so an editor looking tags up loads no Babel.
const projectEntry = path.join(srcDir, "project.ts");
let projectModules: Set<string> | undefined;
function isProjectModule(id: string, ctx: ChunkingContext) {
  if (!projectModules) {
    projectModules = new Set([projectEntry]);
    for (const module of projectModules) {
      for (const imported of ctx.getModuleInfo(module)?.importedIds || []) {
        projectModules.add(imported);
      }
    }
  }
  return projectModules.has(id);
}

// Publish only the public declarations from the workspace's TypeScript build.
for (const name of ["core.d.ts", "project.d.ts"]) {
  fs.copyFileSync(
    path.join(cwd, "../../dist/compiler/src", name),
    path.join(distDir, name),
  );
}

await Promise.all([
  // Every published entry is built in ONE rolldown pass so shared modules land
  // in shared chunks. The legacy entries share configuration, and core and
  // project must agree on the identity of each Project instance.
  build({
    cwd,
    platform: "node",
    input: {
      index: "src/legacy/index.ts",
      core: "src/core.ts",
      project: "src/project.ts",
      config: "src/legacy/config.ts",
      register: "src/legacy/register.cts",
      "babel-utils": "src/babel-utils/index.ts",
      translator: "src/babel-utils/translator.ts",
    },
    // Keep babel-utils in the same graph as its callers to avoid a cycle
    // through the published entry. The register hook loads the public compiler.
    // `entities` is bundled because it is ESM only, keeping this CJS output
    // requirable, and `relative-import-path` so its `path` is the one this
    // package's `browser` field maps. `resolve-sync` stays a dependency: its
    // environment's resolver picks its Node or browser defaults, which
    // bundling it here would lock to Node's.
    external: (id) => /^[^./#]/.test(id) && !bundled.test(id),
    output: {
      dir: "dist",
      format: "cjs",
      strict: true,
      sourcemap: false,
      minify: "dce-only",
      entryFileNames: "[name].js",
      chunkFileNames: "chunk-[name].js",
      // One chunk for what the entries share, so loading one costs few files.
      // The legacy compile stays out: it loads `@babel/core`. The tag lookup gets
      // its own, which loads no Babel, so an editor looking tags up loads no Babel.
      codeSplitting: {
        groups: [
          {
            debugName: "project",
            name: (id, ctx) => (isProjectModule(id, ctx) ? "project" : null),
          },
          {
            name: "src",
            test: (id: string) =>
              id.startsWith(srcDir) && !id.startsWith(legacyDir),
          },
        ],
      },
      // Match the interop the babel build published: a default export stays on
      // `.default` behind an `__esModule` marker rather than being unwrapped
      // onto `module.exports`.
      exports: "named",
      esModule: true,
    },
  }),
  buildBabel(),
]);

async function buildBabel() {
  // Babel selects different config loaders on the two platforms. On both,
  // legacy shares the parser and visitor caches with core, which never loads it.
  for (const platform of ["node", "browser"] as const) {
    await build({
      platform,
      transform: {
        define: {
          // The compiler patches Babel 7 and relies on its AST shape.
          "process.env.BABEL_TYPES_8_BREAKING": "false",
          ...(platform === "browser" && {
            "process.env.BABEL_ENV": "undefined",
            "process.env.BROWSERSLIST": "undefined",
            "process.env.BROWSERSLIST_CONFIG": "undefined",
          }),
        },
      },
      plugins: [
        presetTypeScriptVersionStub,
        pruneParserPlugins,
        pruneHelpers,
        inlineVisitorKeys,
        nodeAndBrowser,
      ],
      input: {
        babel: "internal/babel/index.ts",
        "babel-legacy": "internal/babel/legacy.ts",
        "babel-parser": "internal/babel/parser.ts",
      },
      cwd,
      // htmljs-parser is a dependency of the compiler, whose own code loads it.
      external: ["browserslist", "path", "assert", "fs", "htmljs-parser"],
      output: {
        sourcemap: false,
        minify: "dce-only",
        format: "cjs",
        strict: true,
        dir: "dist",
        entryFileNames: platform === "node" ? "[name].js" : "[name].web.js",
        // Share identical chunks across the two builds.
        chunkFileNames: "chunk-babel-[hash].js",
      },
    });
  }
}
