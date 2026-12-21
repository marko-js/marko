import path from "path";

import { builtinTaglibs, getRegistry } from "../taglib";
import {
  clearCaches,
  LookupDependencies,
  type State,
} from "../taglib/dependencies";
import { parseJSON, type Props, readJSONText } from "../taglib/json";
import {
  optionalPackages,
  Registry,
  type TaglibLookup,
  type Translator,
} from "../taglib/lookup";
import type { TaglibEntry } from "../taglib/taglib";
import { load, pkg, resolve } from "../util/environment";
import type { FileSystem } from "../util/fs";
import tryLoadTranslator from "../util/try-load-translator";
import { globalConfig } from "./config";

// The process's, which a `Project`'s lookups leave out (see `State.taglibs`).
const registeredTaglibs: TaglibEntry[] = builtinTaglibs.slice();
const excludedDirs = new Set<string>();
const excludedPackages = new Set<string>();

export function buildLookup(
  dirname: string,
  requestedTranslator: unknown = globalConfig.translator,
  onError?: (err: Error) => void,
  fileSystem: FileSystem = globalConfig.fileSystem,
): TaglibLookup {
  const registry = getRegistry(
    tryLoadTranslator(requestedTranslator),
    fileSystem,
    createRegistry,
    onError,
  );
  try {
    return LookupDependencies.getLayer(registry.dependencies(dirname));
  } catch (err) {
    if (!onError) throw err;
    onError(err as Error);
    return loadLookupAbove(registry, dirname);
  }
}

export function register(id: string, props?: Props) {
  registeredTaglibs.push(props === undefined ? resolveTaglib(id) : [id, props]);
  clearCaches();
}

export function excludeDir(dir: string) {
  excludedDirs.add(dir);
  clearCaches();
}

export function excludePackage(name: string) {
  excludedPackages.add(name);
  clearCaches();
}

// From the root package of the process's working directory, as installed: like
// any install, a change to them comes with one, after which callers `clearCaches`.
export function resolveOptionalTaglibs(
  taglibIds: string[],
  onError?: (err: Error) => void,
) {
  return resolveLegacyTaglibs(taglibIds, onError, globalConfig.fileSystem);
}

export function createRegistry(
  state: State,
  translator: Translator,
  onError?: (err: Error) => void,
) {
  return new Registry(
    state,
    translator,
    registeredTaglibs,
    resolveLegacyTaglibs(translator.optionalTaglibs || [], onError, state.fs),
    excludedDirs,
    excludedPackages,
  );
}

type LegacyTaglibEntry = [id: string, props: Props];

function resolveLegacyTaglibs(
  ids: string[],
  onError: ((err: Error) => void) | undefined,
  fs: FileSystem,
) {
  const entries: LegacyTaglibEntry[] = [];
  for (const id of optionalPackages(ids, pkg)) {
    try {
      entries.push(resolveTaglib(id, fs));
    } catch (err) {
      if (!onError) throw err;
      onError(err as Error);
    }
  }
  return entries;
}

// The closest directory above whose taglibs do load still has its tags.
function loadLookupAbove(registry: Registry, dirname: string) {
  for (let dir = dirname, parent; (parent = path.dirname(dir)) !== dir;) {
    try {
      return LookupDependencies.getLayer(registry.dependencies((dir = parent)));
    } catch {
      // ignore
    }
  }
  return registry.empty;
}

/** A legacy registration, resolved from the process's package. */
function resolveTaglib(
  id: string,
  fileSystem = globalConfig.fileSystem,
): LegacyTaglibEntry {
  const isFile = /^[./\\]/.test(id) || path.isAbsolute(id);
  if (!isFile && !id.endsWith(".json")) {
    id = path.join(id, "marko.json");
  }

  const resolved = resolve(id);
  // A file is read as discovered taglibs are, allowing comments.
  return [
    resolved,
    isFile && resolved.endsWith(".json")
      ? parseJSON(resolved, readJSONText(fileSystem, resolved, undefined))
      : (load(resolved) as Props),
  ];
}
