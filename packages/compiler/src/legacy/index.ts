import type nodeFS from "fs";
import path from "path";

import type { PluginItem } from "@babel/core";
import type { CompileResult, Config, MarkoMeta } from "@marko/compiler";
import { DiagnosticType } from "@marko/compiler/babel-utils";
import { types } from "@marko/compiler/internal/babel";
import {
  createConfigItem,
  transformAsync,
  transformSync,
} from "@marko/compiler/internal/babel/legacy";

import pkg from "../../package.json" with { type: "json" };
import { getEntryKind, isTranslatedOutput } from "../pipeline";
import appendAgentFixGuide, { agentFixGuide } from "../util/agent-fix-guide";
import {
  buildCodeFrameError,
  type CompileError,
} from "../util/build-code-frame";
import type { MarkoOpts } from "../util/compile-file";
import { endCompile, startCompile } from "../util/compiling";
import { cwd, pkg as rootPackage } from "../util/environment";
import throwAggregateError from "../util/merge-errors";
import shouldOptimize from "../util/should-optimize";
import tryLoadTranslator from "../util/try-load-translator";
import markoPlugin from "./babel-plugin";
import {
  configure,
  type Defaults,
  globalConfig,
  translatorConflict,
} from "./config";
import * as taglib from "./taglib";
export const version = pkg.version;
export { configure, globalConfig, taglib, types };

/** Babel's options, as its transforms take them. */
type TransformOptions = NonNullable<Parameters<typeof transformSync>[1]>;

/** Babel's options for a compile, which hand the Marko plugin its config. */
type BabelConfig = TransformOptions & {
  parserOpts: { markoOpts: MarkoOpts };
};

/** Babel's result for a template, in Marko's types: Marko's plugin keeps its metadata. */
interface BabelResult {
  ast: CompileResult["ast"];
  map: CompileResult["map"];
  code: string | null;
  metadata: { marko: CompileResult["meta"] };
}

const hasBabel = !!(
  rootPackage?.dependencies?.["@babel/core"] ||
  rootPackage?.devDependencies?.["@babel/core"]
);

export async function compile(src: string, filename: string, config?: Config) {
  const markoConfig = loadDefaults(config);
  startCompile();
  try {
    const babelResult = (await transformAsync(
      src,
      getBabelConfig(filename, markoConfig),
    )) as BabelResult;
    return buildResult(src, filename, markoConfig, babelResult);
  } catch (err) {
    throw appendAgentFixGuide(err, markoConfig.translator);
  } finally {
    endCompile();
  }
}

export function compileSync(src: string, filename: string, config?: Config) {
  const markoConfig = loadDefaults(config);
  startCompile();
  try {
    const babelResult = transformSync(
      src,
      getBabelConfig(filename, markoConfig),
    ) as BabelResult;
    return buildResult(src, filename, markoConfig, babelResult);
  } catch (err) {
    // Errors pass through as thrown, so nesting deep enough to overflow Babel's
    // traversal surfaces as a bare `RangeError`; such templates are pathological.
    throw appendAgentFixGuide(err, markoConfig.translator);
  } finally {
    endCompile();
  }
}

export async function compileFile(
  filename: string,
  config?: Config,
): ReturnType<typeof compile> {
  return new Promise((resolve, reject) => {
    // The configured file system may be a sync one; `readFile` is Node's.
    (getFs(config) as typeof nodeFS).readFile(filename, "utf-8", (err, src) => {
      if (err) {
        return reject(err);
      }

      return resolve(compile(src, filename, config));
    });
  });
}

export function compileFileSync(filename: string, config?: Config) {
  const src = getFs(config).readFileSync(filename, "utf8");
  return compileSync(src, filename, config);
}

export function getRuntimeEntryFiles(
  output: string,
  requestedTranslator: unknown = globalConfig.translator,
) {
  const translator = tryLoadTranslator(requestedTranslator);
  if (translator && translator.getRuntimeEntryFiles) {
    return translator.getRuntimeEntryFiles(
      output,
      globalConfig.optimize ?? shouldOptimize(),
      globalConfig.patches,
    );
  }

  return [];
}

export function getRuntimeVersion(
  requestedTranslator: unknown = globalConfig.translator,
) {
  return tryLoadTranslator(requestedTranslator)?.version ?? "0.0.0";
}

const outputValues = new Set(["html", "dom", "source", "migrate", "hydrate"]);

// Babel caches plugin setup by config item and descriptors by array identity.
// Reuse the same Marko item in the default list and each custom list.
const markoPluginItem = createConfigItem(markoPlugin, {
  type: "plugin",
  dirname: cwd,
});
const defaultPlugins = [markoPluginItem];
const pluginsByUserPlugins = new WeakMap<PluginItem[], PluginItem[]>();

function loadDefaults(config?: Config): Defaults {
  const markoConfig: Defaults = { ...globalConfig, ...config };

  if (!outputValues.has(markoConfig.output)) {
    throw new Error(
      `Invalid Marko compiler option "output": ${JSON.stringify(markoConfig.output)}. Expected one of: ${[...outputValues].join(", ")}.`,
    );
  }

  if (
    markoConfig.stripTypes === false &&
    markoConfig.modules === "cjs" &&
    isTranslatedOutput(markoConfig.output)
  ) {
    throw new Error(
      `Invalid Marko compiler options: CommonJS output ("modules": "cjs") can't keep TypeScript, so "stripTypes" can't be false.`,
    );
  }

  return markoConfig;
}

function getBabelConfig(filename: string, markoConfig: Defaults): BabelConfig {
  const translated = isTranslatedOutput(markoConfig.output);
  const translator = loadTranslator(markoConfig);

  // Preserve custom options for legacy hooks. Only the host receives asset callbacks.
  const markoOpts = {
    ...markoConfig,
    translator,
    linkAssets: markoConfig.linkAssets?.runtime,
    browserManifests: true,
    optimize: markoConfig.optimize ?? shouldOptimize(),
    stripTypes: markoConfig.stripTypes ?? translated,
    // Class historically inlines metadata for every value except explicit false.
    meta: markoConfig.meta !== false,
  };
  const babelConfig = markoConfig.babelConfig as TransformOptions | undefined;
  const loadConfig = translated && hasBabel;
  return {
    filenameRelative: filename ? path.relative(cwd, filename) : undefined,
    sourceRoot: filename ? path.dirname(filename) + path.sep : undefined,
    sourceFileName: filename ? path.basename(filename) : undefined,
    babelrc: loadConfig,
    configFile: loadConfig,
    browserslistConfigFile: loadConfig,
    // A template never carries an input map, so Babel must not take one from a
    // `sourceMappingURL` comment inside it.
    inputSourceMap: false,
    ...babelConfig,
    filename,
    sourceType: "module",
    // An entry wrapper's own map is meaningless; the translator still keeps
    // extracted `<style>` maps off `markoConfig.sourceMaps` regardless.
    sourceMaps: getEntryKind(markoConfig) ? false : markoConfig.sourceMaps,
    code: markoConfig.code,
    ast: markoConfig.ast,
    // The Marko plugin is set up once, without options; each compile hands it
    // its own as options of the parser the plugin overrides.
    parserOpts: {
      ...babelConfig?.parserOpts,
      markoOpts,
    },
    plugins: getPlugins(babelConfig?.plugins),
  };
}

// Each browser entry the compile reports, as `onAsset` takes them.
function reportAssets(linkAssets: Config["linkAssets"], meta: MarkoMeta) {
  if (linkAssets && meta.entries) {
    for (const { kind, file, id } of meta.entries) {
      linkAssets.onAsset(kind === "client" ? "page" : "load", file, id);
    }
  }
}

function loadTranslator(markoConfig: Defaults) {
  const { translator: requested = globalConfig.translator } = markoConfig;
  const translator = tryLoadTranslator(requested);

  if (!translator && translatorConflict) {
    const [first, second] = translatorConflict;
    throw new Error(
      `@marko/compiler: no translator was detected since package.json depends on both "${first}" and "${second}"; set the "translator" option (eg "${first}/translator").`,
    );
  }

  if (!translator?.translate && typeof translator?.load !== "function") {
    throw new Error(
      "@marko/compiler: translator must provide a translate visitor object",
    );
  }

  if (
    markoConfig.output === "hydrate" &&
    typeof markoConfig.resolveVirtualDependency !== "function"
  ) {
    throw new Error(
      `@marko/compiler: the "resolveVirtualDependency" option must be supplied when output is "hydrate".`,
    );
  }
  return translator;
}

function getPlugins(userPlugins: TransformOptions["plugins"]) {
  if (!userPlugins || userPlugins.length === 0) return defaultPlugins;
  let plugins = pluginsByUserPlugins.get(userPlugins);
  if (!plugins) {
    plugins = [markoPluginItem, ...userPlugins];
    pluginsByUserPlugins.set(userPlugins, plugins);
  }
  return plugins;
}

function buildResult(
  src: string,
  filename: string,
  markoConfig: Defaults,
  babelResult: BabelResult,
): Omit<CompileResult, "code"> & { code: string | null } {
  const {
    ast,
    map,
    code,
    metadata: { marko: meta },
  } = babelResult;

  reportAssets(markoConfig.linkAssets, meta);
  if (markoConfig.errorRecovery) {
    // Recovery returns instead of throwing, so the guide the catch blocks put
    // on an error has to reach the diagnostic an agent reads instead.
    const guide = agentFixGuide(markoConfig.translator);
    if (guide) {
      // The array belongs to this output. Its diagnostics can come from the cache.
      const index = meta.diagnostics.findIndex(
        (d) => d.type === DiagnosticType.Error,
      );
      if (index !== -1) {
        const error = meta.diagnostics[index];
        meta.diagnostics[index] = { ...error, label: error.label + guide };
      }
    }
  } else {
    const errors: CompileError[] = [];

    for (const diag of meta.diagnostics) {
      if (diag.type === DiagnosticType.Error) {
        errors.push(buildCodeFrameError(filename, src, diag.loc, diag.label));
      }
    }

    throwAggregateError(errors);
  }

  return { ast, map, code, meta };
}

export function _clearDefaults() {
  globalConfig.cache.clear();
}

function getFs(config?: Config) {
  return config?.fileSystem || globalConfig.fileSystem;
}
