import nodeFS from "fs";
import path from "path";

import type { TagDefinition } from "@marko/compiler/babel-utils";

import { detectTranslator } from "./defaults";
import { getRegistry, matchSupportingFiles as match } from "./taglib";
import {
  changed,
  clearCaches,
  Dependencies as Reads,
  LookupDependencies,
  setProject,
  snapshot,
  type Stamp,
  stateOf,
} from "./taglib/dependencies";
import { resolveRelativePathFrom } from "./taglib/import";
import type { TaglibLookup } from "./taglib/lookup";
import { getTagDefFile, isNativeTagDef, hasHooks } from "./taglib/tag";
import { cwd, type PackageJSON } from "./util/environment";
import { exists, stat } from "./util/fs";
import { projects } from "./util/project-config";
import { hashString } from "./util/quick-hash";
import tryLoadTranslator from "./util/try-load-translator";

const installStateFiles = [
  "pnpm-lock.yaml",
  "package-lock.json",
  "npm-shrinkwrap.json",
  "yarn.lock",
  "bun.lock",
  "bun.lockb",
  // A checkout can update a lockfile before packages are installed.
  "node_modules/.package-lock.json",
  "node_modules/.pnpm/lock.yaml",
  "node_modules/.yarn-integrity",
  "node_modules/.yarn-state.yml",
  ".pnp.cjs",
  ".pnp.data.json",
];

/**
 * Lockfiles and install state, including missing paths, up to the repository root.
 * Stops before the home directory unless it is the given root.
 */
export function getInstallStatePaths(root: string): string[] {
  return installStatePaths(root, nodeFS);
}

function installStatePaths(root: string, fileSystem: FileSystem) {
  const files: string[] = [];
  const home =
    typeof process === "object" &&
    (process.env?.HOME || process.env?.USERPROFILE);
  let dir = path.resolve(root);
  for (;;) {
    for (const name of installStateFiles) files.push(path.join(dir, name));
    const parent = path.dirname(dir);
    if (
      dir === parent ||
      parent === home ||
      exists(fileSystem, path.join(dir, ".git"))
    )
      return files;
    dir = parent;
  }
}

/** Match adjacent filenames in an existing listing. Class also accepts bare names beside template.marko. */
export const matchSupportingFiles: <K extends string>(
  filename: string,
  entries: readonly string[],
  kinds: readonly K[],
  api: "tags" | "class",
) => { [Kind in K]?: string } = match;

/**
 * A translator module, as `@marko/runtime-tags/translator` and `marko/translator` export, from
 * this compiler's release or later: only Marko's own, as what the compiler reads changes with them.
 */
export interface Translator {
  /** The version of the runtime it compiles for. */
  version: string;
  /** Its tags, as `[id, taglib, load?]`: `load` gives the hooks the taglib names by id. */
  taglibs: [id: string, taglib: object, load?: (id: string) => unknown][];
  /** Extra taglibs enabled when the root package depends on them. */
  optionalTaglibs?: string[];
  /** The directories beside a template its own tags are found in, eg `"tags"`. */
  tagDiscoveryDirs: string[];
  /** Gives visitors (`transform`, `analyze`, `translate`) and the `entry` builder on first use. */
  load?(id: string): unknown;
  /** Its Babel visitors, typed opaquely so these types hold no Babel's. */
  analyze?: unknown;
  transform?: unknown;
  /** Required unless `load` gives it. */
  translate?: unknown;
  /** The runtime's entry files for `output`, optimized or not. */
  getRuntimeEntryFiles(
    output: "html" | "dom",
    optimize: boolean,
    patches?: boolean,
  ): string[];
}

/**
 * What the compiler reads files through, as Node's `fs`: called synchronously, any number of
 * times and in no set order, so what it gives must not depend on which compile asks.
 */
export interface FileSystem {
  /** Throws for a missing path. */
  statSync(path: string): {
    isFile(): boolean;
    isDirectory(): boolean;
    mtimeMs: number;
    ctimeMs: number;
  };
  readFileSync(path: string, encoding: "utf8"): string;
  /** The names of a directory's entries. */
  readdirSync(path: string): string[];
  /** Resolves links in an installed package's path; without it, paths are kept as found. */
  realpathSync?(path: string): string;
}

export interface ProjectOptions {
  /**
   * Skip tag directory scans for versioned dependencies in lookup.digest.
   * Enable only when the host's cache key covers installed tag changes.
   * In either mode, report an install: its lockfile to `invalidate`, or by `revalidate`.
   */
  immutablePackages?: boolean;
  /**
   * Base directory for paths, template IDs and package.json discovery. If omitted,
   * paths use the working directory at module load and IDs use the nearest enclosing
   * package directory, falling back to the working directory.
   */
  root?: string;
  /** A translator, or the request for one. Defaults to the one `root`'s package.json depends on. */
  translator?: string | Translator;
  /**
   * What files are read through when they are not on disk, as in a browser. Leave it
   * out to read the disk directly: a file system given is called for every read.
   */
  fileSystem?: FileSystem;
  /**
   * Taglibs only this project sees, besides its project's: a package name or taglib path from
   * `root`, or `[id, taglib]`, a taglib file's contents and the id its relative paths resolve from.
   */
  taglibs?: readonly (
    | string
    | readonly [id: string, taglib: { [x: string]: unknown }]
  )[];
}
declare const dependencies: unique symbol;

/** What a compile or tag lookup read, opaque: visit it with `forEachDependency`. */
export interface Dependencies {
  readonly [dependencies]: never;
}

/**
 * Visits reads of a lookup or compile, including templates it loaded. Layers in
 * `seen` are skipped. A path may be read in more than one layer.
 */
export const forEachDependency = Reads.forEach as unknown as (
  dependencies: Dependencies,
  visit: (path: string, kind: "file" | "missing" | "directory") => void,
  seen?: WeakSet<Dependencies>,
) => void;

export interface Tag {
  readonly name: string;
  readonly filePath: string;
  readonly taglibId: string;
  readonly packageName?: string;
  /** @deprecated Class API input property for an attribute tag. */
  readonly targetProperty?: string;
  /** @deprecated Whether a Class API tag library declares this as an attribute tag. */
  readonly isNestedTag?: boolean;
  /** @deprecated Attribute tags declared by a Class API tag library, by name. */
  readonly nestedTags?: { readonly [name: string]: Tag };
  readonly template?: string;
  /** @deprecated Path to a Class API renderer module. */
  readonly renderer?: string;
  readonly types?: string;
  readonly native: boolean;
  /** Whether hooks compile it, which importing its file directly would skip. */
  readonly hasHooks: boolean;
  readonly parseOptions?: {
    readonly text?: boolean;
    readonly statement?: boolean;
    readonly openTagOnly?: boolean;
    readonly rawOpenTag?: boolean;
  };
}

export interface Lookup {
  readonly dependencies: Dependencies;
  /** The API required by the translator or the template's directory. */
  readonly forceAPI: "tags" | undefined;
  /** Used only when neither the directory nor the template syntax selects an API. */
  readonly fallbackAPI: "tags" | "class";
  /** Lazy identity for this lookup within a fixed translator and inline configuration. */
  readonly digest: number;
  readonly error: string | undefined;
  readonly tags: readonly Tag[];
  get(name: string): Tag | undefined;
  /**
   * Resolve the tag here and form its runtime import relative to `from`.
   * Pass `"type"` to prefer the tag’s type declaration.
   */
  importFor(
    from: string,
    name: string,
    kind?: "type" | "value",
  ): string | undefined;
}

const noTaglibs: ProjectOptions["taglibs"] = [];
const lookups = new WeakMap<LookupDependencies<TaglibLookup>, Lookup>();

/** Discovery and change tracking shared by language tools and compilers. */
export class Project {
  readonly root: string;
  /** Entries that can give a directory a different lookup from its parent. */
  readonly discoveryNames: readonly string[];
  constructor(options: ProjectOptions = {}) {
    const { root: base, taglibs = noTaglibs } = options;
    const root = base == null ? cwd : path.resolve(base);
    // Its own handle on the file system, so what this project read, and what an
    // invalidation marks stale, is its alone.
    const fileSystem: FileSystem = ownHandle(options.fileSystem ?? nodeFS);
    // The project: its package.json picks the translator and the optional taglibs,
    // and its lookups look above it only within a package, with its own taglibs.
    if (!Array.isArray(taglibs)) {
      throw new Error(
        `@marko/compiler/project: "taglibs" is a list of package names, taglib file paths and [id, taglib] pairs.`,
      );
    }
    const state = setProject(fileSystem, root, taglibs);
    state.immutablePackages = options.immutablePackages === true;
    const requested =
      options.translator ?? findTranslator(root, state.project.pkg);
    const translator = tryLoadTranslator(requested, root);
    if (!translator?.translate && typeof translator?.load !== "function") {
      throw new Error(
        `@marko/compiler/project: "translator" must be a translator module, or the request that resolves to one.`,
      );
    }
    if (typeof requested === "string") state.translator = translator;

    this.root = root;
    this.discoveryNames = [
      "package.json",
      "marko.json",
      ...translator.tagDiscoveryDirs,
    ];
    projects.set(this, {
      root,
      idRoot:
        base === undefined ? (state.project.pkg?.__dirname ?? root) : root,
      translator,
      requested,
      analyses: new Set(),
      fileSystem,
      install: installStamps(fileSystem, root),
    });
  }

  /** Ask again after invalidation. Read the tags or digest before enumerating dependencies. */
  lookup(dir: string): Lookup {
    const { root, translator, fileSystem } = projects.get(this)!;
    dir = path.resolve(root, dir);
    const deps = getRegistry(translator, fileSystem).dependencies(dir);
    let lookup = lookups.get(deps);
    if (!lookup)
      lookups.set(
        deps,
        (lookup = new DirectoryLookup(
          root,
          dir,
          deps,
          translator.preferAPI === "tags",
        )),
      );
    return lookup;
  }

  /**
   * Report changes once per project. All attached compilers see them immediately.
   * The promise lists the affected templates, including any still compiling. A lockfile
   * or a path inside an installed package reports an install, which affects every template.
   */
  async invalidate(paths: string | Iterable<string>): Promise<string[]> {
    const { fileSystem, root, install } = projects.get(this)!;
    const resolved: string[] = [];
    let installed = !install;
    for (const input of typeof paths === "string" ? [paths] : paths) {
      const file = path.resolve(root, input);
      resolved.push(file);
      installed ||= installFile.test(file);
    }
    if (installed) {
      const stale = reinstall(this);
      if (stale) return stale;
    }
    const marked = stateOf(fileSystem).invalidate(resolved);
    if (marked.length) evict(this, marked);
    return marked;
  }

  /**
   * Check for changes on disk, an install among them. Like invalidate, takes effect
   * before returning the promise.
   */
  async revalidate(): Promise<string[]> {
    const { fileSystem, install } = projects.get(this)!;
    if (!install || installChanged(fileSystem, install)) {
      const stale = reinstall(this);
      if (stale) return stale;
    }
    const marked = stateOf(fileSystem).revalidate();
    if (marked.length) evict(this, marked);
    return marked;
  }
}

// A lockfile or package manager state file, or a file in a package in `node_modules`
// (not in a tool's own directory there, as `.cache`).
const installFile = new RegExp(
  `[\\\\/](?:node_modules[\\\\/](?!\\.)|(?:${installStateFiles
    .map((name) =>
      name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replaceAll("/", "[\\\\/]"),
    )
    .join("|")})$)`,
);

// Avoid reading large lockfiles. Report installs that preserve metadata with `invalidate`.
function installStamps(fileSystem: FileSystem, root: string) {
  const stamps = new Map<string, Stamp | undefined>();
  for (const file of installStatePaths(root, fileSystem)) {
    stamps.set(file, snapshot(stat(fileSystem, file)));
  }
  return stamps;
}

function installChanged(
  fileSystem: FileSystem,
  install: Map<string, Stamp | undefined>,
) {
  for (const [file, before] of install) {
    if (changed(before, stat(fileSystem, file))) return true;
  }
  return false;
}

// An install can change anything read of a package, and which packages there
// are: everything is read again, as by a new project. Gives every template.
function reinstall(project: Project) {
  const record = projects.get(project)!;
  const { fileSystem } = record;
  const registry = stateOf(fileSystem).registries.get(record.translator);
  try {
    clearCaches(fileSystem);
  } catch {
    // Keep the last good project and retry the install on the next change.
    record.install = undefined;
    return;
  }
  record.install = installStamps(fileSystem, record.root);
  evict(project);
  return registry?.templates() ?? [];
}

function evict(project: Project, marked?: string[]) {
  const { analyses } = projects.get(project)!;
  for (const ref of analyses) {
    const cache = ref.deref();
    if (!cache) analyses.delete(ref);
    else if (!marked) cache.clear();
    else for (const file of marked) cache.delete(file);
  }
}

// Shared by lookups that failed to load.
const none = Object.freeze([]);
const tags = new WeakMap<TagDefinition, Tag>();
const tagLists = new WeakMap<TaglibLookup, readonly Tag[]>();
class DirectoryLookup implements Lookup {
  #root: string;
  #layer: TaglibLookup | undefined;
  readonly dependencies: Dependencies;
  readonly error: string | undefined;
  readonly forceAPI: "tags" | undefined;
  readonly fallbackAPI: "tags" | "class";

  constructor(
    root: string,
    dir: string,
    deps: LookupDependencies<TaglibLookup>,
    tagsOnly: boolean,
  ) {
    this.#root = root;
    this.dependencies = deps as unknown as Dependencies;
    try {
      this.#layer = LookupDependencies.getLayer(deps);
    } catch (err) {
      this.error = (err as Error).message;
    }
    this.forceAPI = tagsOnly ? "tags" : this.#layer?.getForcedAPI(dir);
    this.fallbackAPI = tagsOnly
      ? "tags"
      : (this.#layer?.fallbackAPI ?? "class");
  }

  get digest() {
    return this.#layer
      ? this.#layer.digest()
      : hashString(this.error!.replaceAll(this.#root + path.sep, "./"));
  }

  get tags() {
    const layer = this.#layer;
    if (!layer) return none;
    let list = tagLists.get(layer);
    if (!list) tagLists.set(layer, (list = layer.getTagsSorted().map(tagView)));
    return list;
  }

  get(name: string) {
    const layer = this.#layer;
    if (layer) {
      const tag = layer.getTag(name);
      if (tag) return tagView(tag);
    }
  }

  importFor(from: string, name: string, kind?: "type" | "value") {
    const layer = this.#layer;
    if (!layer) return;
    const tag = layer.getTag(name);
    if (!tag) return;
    const target = (kind === "type" && tag.types) || getTagDefFile(tag);
    if (target)
      return resolveRelativePathFrom(
        path.resolve(this.#root, from),
        target,
        tag,
        false,
        layer.registry.fs,
      );
  }
}

function tagView(tag: TagDefinition): Tag {
  let view = tags.get(tag);
  if (!view) {
    view = {
      name: tag.name,
      filePath: tag.filePath,
      taglibId: tag.taglibId,
      packageName: tag.packageName,
      template: tag.template,
      renderer: tag.renderer,
      types: tag.types,
      native: isNativeTagDef(tag),
      hasHooks: hasHooks(tag),
      targetProperty: tag.targetProperty,
      isNestedTag: tag.isNestedTag,
      nestedTags: tag.nestedTags && nestedViews(tag.nestedTags),
      parseOptions: tag.parseOptions,
    };
    tags.set(tag, view);
  }
  return view;
}

function nestedViews(nestedTags: NonNullable<TagDefinition["nestedTags"]>) {
  const views: { [name: string]: Tag } = {};
  for (const name in nestedTags) views[name] = tagView(nestedTags[name]);
  return views;
}

// The request a project's own package.json picks.
function findTranslator(root: string, pkg: PackageJSON | null) {
  const detected = detectTranslator(pkg);
  if (typeof detected === "string") return detected;
  throw new Error(
    `@marko/compiler/project: the package.json above ${root} depends on both "${detected[0]}" and "${detected[1]}"; set "translator" (eg "${detected[0]}/translator").`,
  );
}

// Its own handle on a file system: each method runs on the object given (a class's private
// fields stay reachable), and Node's own stay as they are, which the lookup's `stat` looks for.
function ownHandle(fs: FileSystem): FileSystem {
  return {
    statSync: ownMethod(fs, fs.statSync, nodeFS.statSync),
    readFileSync: ownMethod(fs, fs.readFileSync, nodeFS.readFileSync),
    readdirSync: ownMethod(fs, fs.readdirSync, nodeFS.readdirSync),
    realpathSync:
      fs.realpathSync && ownMethod(fs, fs.realpathSync, nodeFS.realpathSync),
  };
}

function ownMethod<F extends (...args: any[]) => unknown>(
  fs: FileSystem,
  method: F,
  node: unknown,
): F {
  return method === node ? method : (method.bind(fs) as F);
}
