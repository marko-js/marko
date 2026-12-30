import nodePath from "path";

import type {
  PluginDefinition,
  TagDefinition,
} from "@marko/compiler/babel-utils";
import type * as t from "@marko/compiler/types";

import { exists, type FileSystem, isDirectory, stat } from "../util/fs";
import { Hash, hashString } from "../util/quick-hash";
import {
  installedPackage,
  type ResolvedPackage,
  resolveRequire,
} from "../util/resolve";
import {
  inNodeModules,
  isTagsDirName,
  LookupDependencies,
  type Names,
  stateOf,
} from "./dependencies";
import { isProps, parseJSON, type Props, readJSONText } from "./json";
import {
  addHooks,
  bindTag,
  createTemplateTag,
  loadTag,
  propName,
  toHook,
} from "./tag";

/**
 * A taglib by its id and props. A translator's own gives the `load` its hooks named by id
 * load through, so the entry still loads them where another translator lists it.
 */
export type TaglibEntry = [
  id: string,
  props: Props,
  load?: (id: string) => unknown,
];

export interface Taglib {
  /** The file system its tags are read through. */
  fs: FileSystem;
  id: string;
  filePath: string;
  dirname: string;
  packageName: string | undefined;
  owner: ResolvedPackage | undefined;
  classTaglibs: boolean;
  /** Its `tags-dir`, `undefined` when it leaves tag discovery for its directory on. */
  tagsDir: string | string[] | false | null | undefined;
  /** For a discovered tags dir, the name it was discovered by. */
  discoveryDir: string | undefined;
  /** Where its tags are found, in search order. */
  sources: (TagEntries | TagsDir)[];
  migrators: PluginDefinition<t.Program>[] | undefined;
  transformers: PluginDefinition<t.Program>[] | undefined;
  translators: PluginDefinition<t.Program>[] | undefined;
  /** The taglibs its `taglib-imports` name, theirs included, in import order. */
  imports: Taglib[] | undefined;
  /** Where its lookup records what it reads; none for a built-in or installed taglib. */
  deps: LookupDependencies | undefined;
  /** For a translator's own taglib, what loads the hooks it names by id. */
  load: ((id: string) => unknown) | undefined;
  /** A hash of its file's text, which a digest counts it by; none for one given as props, or discovered. */
  textHash: number | undefined;
}

/** Tags found by name. */
export interface TagSource {
  get(name: string): TagDefinition | undefined;
  names(): Iterable<string>;
}

interface TaglibOptions {
  fs: FileSystem;
  classTaglibs: boolean;
  /** For an installed package, the name it is installed as. */
  packageName?: string;
  owner?: ResolvedPackage;
  /** Installed, though not under `node_modules` (eg a linked workspace). */
  isInstalled?: boolean;
  /** For a translator's own taglib, its `load`. */
  load?: (id: string) => unknown;
  deps: LookupDependencies | undefined;
}

export function loadTaglibFile(
  file: string,
  options: TaglibOptions,
  imported?: Set<string>,
): Taglib {
  const json = readJSONText(
    options.fs,
    file,
    inNodeModules(file) ? undefined : options.deps,
  );
  return loadTaglib(
    file,
    parseJSON(file, json),
    options,
    hashString(json),
    imported,
  );
}

/**
 * Reads a taglib from its props. Its sources are its `<tag>` entries, then its
 * tags dirs, the last declared first.
 */
export function loadTaglib(
  filePath: string,
  props: Props,
  options: TaglibOptions,
  textHash?: number,
  // Taglib files already imported, so mutual imports end.
  imported?: Set<string>,
): Taglib {
  const dirname = nodePath.dirname(filePath);
  const taglib: Taglib = {
    fs: options.fs,
    id: filePath,
    filePath,
    dirname,
    packageName: options.packageName,
    owner:
      options.owner ?? (options.packageName ? { dir: dirname } : undefined),
    classTaglibs: options.classTaglibs,
    tagsDir: undefined,
    discoveryDir: undefined,
    sources: [],
    migrators: undefined,
    transformers: undefined,
    translators: undefined,
    imports: undefined,
    deps: inNodeModules(filePath) ? undefined : options.deps,
    load: options.load,
    textHash,
  };
  let entries: TagEntries | undefined;
  let importSpecs: unknown[] | undefined;
  const tagsDirs: string[] = [];

  for (const key in props) {
    const value = props[key];

    if (key[0] === "<") {
      (entries ||= new TagEntries(taglib)).add(key.slice(1, -1), value);
      continue;
    }

    switch (propName(key, taglib)) {
      case "tags": {
        const tags = value as Props;
        for (const name in tags) {
          (entries ||= new TagEntries(taglib)).add(name, tags[name]);
        }
        break;
      }
      case "tagsDir": {
        const tagsDir = value as Taglib["tagsDir"];
        taglib.tagsDir = tagsDir;
        if (tagsDir != null && tagsDir !== false) {
          for (const dir of Array.isArray(tagsDir) ? tagsDir : [tagsDir]) {
            tagsDirs.push(resolveTagsDir(taglib, dir));
          }
        }
        break;
      }
      case "exports":
        if (options.isInstalled || inNodeModules(filePath)) {
          taglib.tagsDir = false;
          tagsDirs.push(resolveTagsDir(taglib, value as string));
        }
        break;
      case "migrate":
        taglib.migrators = addHooks(taglib.migrators, taglib, dirname, value);
        break;
      case "transform":
        taglib.transformers = addHooks(
          taglib.transformers,
          taglib,
          dirname,
          value,
        );
        break;
      case "translate":
        taglib.translators = [toHook(taglib, dirname, value)];
        break;
      case "taglibId":
        taglib.id = (value as string) || filePath;
        break;
      case "taglibImports":
        importSpecs = value as unknown[];
        break;
    }
  }

  if (entries) taglib.sources.push(entries);
  for (let i = tagsDirs.length; i--;) {
    taglib.sources.push(new TagsDir(tagsDirs[i], taglib));
  }
  if (importSpecs) {
    taglib.imports = loadImports(
      taglib,
      importSpecs,
      imported || new Set([filePath]),
      options.deps,
    );
  }

  return taglib;
}

/** A tags dir found by its name (eg `tags`) beside a template's directories. */
export function discoveredTaglib(
  fs: FileSystem,
  classTaglibs: boolean,
  path: string,
  name: string,
  deps: LookupDependencies | undefined,
): Taglib {
  const taglib: Taglib = {
    fs,
    id: path,
    filePath: path,
    dirname: nodePath.dirname(path),
    packageName: undefined,
    owner: undefined,
    // A discovered `tags` dir only holds Tags API templates (see the interop's
    // `isTagsAPI`), so class API rules never apply to it.
    classTaglibs: classTaglibs && name !== "tags",
    tagsDir: undefined,
    discoveryDir: name,
    sources: [],
    migrators: undefined,
    transformers: undefined,
    translators: undefined,
    imports: undefined,
    deps,
    load: undefined,
    textHash: undefined,
  };
  taglib.sources.push(new TagsDir(path, taglib));
  return taglib;
}

/**
 * Adds what a taglib gives a lookup to `hash`: its file and text, the JSON files its entries
 * name, and the tags its tags dirs hold; what it imports is a taglib of the lookup's own.
 */
export function hashTaglib(hash: Hash, taglib: Taglib, root: string) {
  if (taglib.packageName) hash.update(taglib.packageName).update("\0");
  hash
    .update(relativeToProject(root, taglib.filePath))
    .updateNumber(taglib.textHash ?? 0);
  for (const source of taglib.sources) source.hashInto(hash, root);
  if (taglib.owner?.version) hash.update(taglib.owner.version).update("\0");
}

/** Whether a taglib adds tags or hooks to a lookup, as an empty `marko.json` does not. */
export function addsToLookup(taglib: Taglib) {
  return !!(
    taglib.sources.length ||
    taglib.migrators ||
    taglib.transformers ||
    taglib.translators
  );
}

/** A taglib's `<tag>` entries, each read into a definition on first use. */
export class TagEntries implements TagSource {
  #taglib: Taglib;
  #props = new Map<string, unknown>();
  #tags = new Map<string, TagDefinition>();
  /** A hash of the text of each JSON file an entry names, by the entry's name, once read. */
  #hashes: Map<string, number> | undefined;

  constructor(taglib: Taglib) {
    this.#taglib = taglib;
  }

  add(name: string, value: unknown) {
    // A `name` prop renames the tag, so it is found by that name.
    this.#props.set(
      isProps(value) && typeof value.name === "string" && value.name
        ? value.name
        : name,
      value,
    );
  }

  get(name: string) {
    let tag = this.#tags.get(name);
    if (tag === undefined) {
      const value = this.#props.get(name);
      if (value === undefined) return;
      tag = loadEntry(name, value, this.#taglib, (this.#hashes ||= new Map()));
      this.#tags.set(name, tag);
    }
    return tag;
  }

  names() {
    return this.#props.keys();
  }

  /** A definition's text and the files it resolves can change independently. */
  hashInto(hash: Hash, root: string) {
    for (const [name, value] of this.#props) {
      if (
        typeof value !== "string" &&
        !(isProps(value) && (value.template || value.renderer))
      )
        continue;
      hash.update(name).update("\0");
      try {
        hashTagFiles(hash, this.get(name)!, root);
      } catch (err) {
        hash.update(
          (err as Error).message.replaceAll(root + nodePath.sep, "./"),
        );
      }
      hash.updateNumber(this.#hashes?.get(name) ?? 0);
    }
  }
}

// Most paths are already normalized and inside the project.
function relativeToProject(root: string, file: string) {
  return file.startsWith(root) && file[root.length] === nodePath.sep
    ? file.slice(root.length + 1)
    : nodePath.relative(root, file);
}

// Moving a project preserves its imports. Keep package names and relative installation paths.
function hashTagFiles(hash: Hash, tag: TagDefinition, root: string) {
  hash
    .update(tag.template ? relativeToProject(root, tag.template) : "")
    .update("\0")
    .update(
      tag.renderer && nodePath.isAbsolute(tag.renderer)
        ? "." + nodePath.sep + relativeToProject(root, tag.renderer)
        : (tag.renderer ?? ""),
    );
}

/**
 * Tags as `<name>.marko` files or tag directories, other directories grouping
 * more one level down; all read on first use.
 */
export class TagsDir implements TagSource {
  #path: string;
  #taglib: Taglib;
  #tags: Map<string, TagDefinition | BrokenDir | UnreadDir> | undefined;
  #shared = false;
  /** The tag definition and any hook selected by its filename, by tag name. */
  #hashes = new Map<string, number>();

  constructor(path: string, taglib: Taglib) {
    this.#path = path;
    this.#taglib = taglib;
    // The directory selects the API even before its tags are read.
    if (taglib.deps) LookupDependencies.addFound(taglib.deps, path, true);
  }

  get(name: string): TagDefinition | undefined {
    const tag = this.#read(name);
    if (tag instanceof BrokenDir) throw tag.error;
    return tag && this.#shared ? bindTag(tag, this.#taglib) : tag;
  }

  #read(name: string) {
    const tags = (this.#tags ||= this.#load());
    let tag = tags.get(name);
    if (tag instanceof UnreadDir) {
      const { taglib, path, entries } = tag;
      const entry: TagDirEntry = { root: this.#path, hash: undefined };
      try {
        tag = readTagDir(name, path, entries, taglib, entry)!;
        if (tag.name !== name) {
          throw new Error(
            `A marko-tag.json can not rename its tag: rename its directory to "${tag.name}" instead. (${tag.filePath})`,
          );
        }
      } catch (err) {
        tag = new BrokenDir(err);
      }
      tags.set(name, tag);
      if (entry.hash !== undefined) this.#hashes.set(name, entry.hash);
    }
    return tag;
  }

  *names() {
    for (const [name, tag] of (this.#tags ||= this.#load())) {
      if (!(tag instanceof BrokenDir)) yield name;
    }
  }

  // Directory listings put the resolved tags in a stable order.
  hashInto(hash: Hash, root: string) {
    // A versioned install can stand in for its own directories. Linked workspace
    // packages and tags outside the package still need their full contents.
    const { fs, owner } = this.#taglib;
    if (
      owner &&
      inNodeModules(owner.dir) &&
      stateOf(fs).immutablePackages &&
      isWithin(owner.dir, this.#path)
    ) {
      owner.version ??= installedPackage(fs, owner.dir).version;
      if (owner.version) {
        hash.update("package\0");
        return;
      }
    }

    const tags = (this.#tags ||= this.#load());
    hash.updateNumber(tags.size);
    for (const name of tags.keys()) {
      const tag = this.#read(name)!;
      hash.update(name).update("\0");
      if (tag instanceof BrokenDir)
        hash.update(String(tag.error).replaceAll(root + nodePath.sep, "./"));
      else hashTagFiles(hash, tag, root);
      hash.updateNumber(this.#hashes.get(name) ?? 0);
    }
  }

  #load() {
    const taglib = this.#taglib;
    let installed: Map<string, TagsDir> | undefined;
    if (!taglib.deps && !taglib.load && inNodeModules(this.#path)) {
      const state = stateOf(taglib.fs);
      installed = taglib.classTaglibs
        ? (state.installedClassTags ??= new Map())
        : (state.installedTags ??= new Map());
      const shared = installed.get(this.#path);
      if (shared) {
        this.#shared = true;
        this.#hashes = shared.#hashes;
        return shared.#tags!;
      }
    }

    const tags = new Map<string, TagDefinition | BrokenDir | UnreadDir>();
    let entries: string[];
    try {
      // Any template or directory added or removed changes its tags.
      entries = listDir(this.#taglib, this.#path, undefined);
    } catch (err) {
      // Removed since it was found; it stays empty until it comes back.
      if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
      entries = [];
    }

    const groups: Listed[] = [];
    this.#addLevel(tags, [{ path: this.#path, entries }], groups);
    if (groups.length) this.#addLevel(tags, groups, undefined);
    installed?.set(this.#path, this);
    return tags;
  }

  // Adds the tags one level down, each tag's own file winning over a directory
  // of the same name at its level, and a level above winning over both. At the
  // top level, other directories are groups to read next.
  #addLevel(
    tags: Map<string, TagDefinition | BrokenDir | UnreadDir>,
    level: Listed[],
    groups: Listed[] | undefined,
  ) {
    const taglib = this.#taglib;
    const { fs, deps } = taglib;
    const dirs: string[] = [];
    const entry: TagDirEntry = { root: this.#path, hash: undefined };
    for (const { path: dir, entries } of level) {
      for (const name of entries) {
        if (!isTagsDirName(name)) continue;
        const path = nodePath.join(dir, name);
        if (name.endsWith(".marko")) {
          // A class API entry left in a grouped folder would shadow `<template>`.
          if (!groups && name === "template.marko") continue;
          const tagName = name.slice(0, -6);
          if (!tags.has(tagName)) {
            tags.set(
              tagName,
              createTemplateTag(tagName, path, this.#path, taglib),
            );
          }
        } else {
          dirs.push(name, path);
        }
      }
    }

    // A renamed tag can share its name with a group whose tags we still need.
    let renamed: Set<string> | undefined;
    for (let i = 0; i < dirs.length; i += 2) {
      const name = dirs[i];
      const path = dirs[i + 1];
      if (tags.has(name) && !renamed?.has(name)) continue;
      if (!isDirectory(fs, path)) {
        if (deps) {
          const parent = stateOf(fs).listing(nodePath.dirname(path));
          (parent.entryKinds ??= new Map()).set(name, false);
        }
        continue;
      }

      let entries: string[];
      let tag: TagDefinition | undefined;
      entry.hash = undefined;
      try {
        // Only the files a tag directory is read by change its tag.
        entries = listDir(
          taglib,
          path,
          taglib.classTaglibs ? classTagDirFiles : tagDirFiles,
        );
        // A `Project`'s tag has its directory's name, so its definition can wait.
        if (stateOf(fs).taglibs && entries.includes("marko-tag.json")) {
          tags.set(name, new UnreadDir(taglib, path, entries));
          continue;
        }
        tag = readTagDir(name, path, entries, taglib, entry);
      } catch (err) {
        if (tags.has(name)) continue;
        tags.set(name, new BrokenDir(err));
        if (entry.hash !== undefined) {
          this.#hashes.set(name, entry.hash);
        }
        continue;
      }

      if (tag) {
        // Under its own name, or the one its `marko-tag.json` gives it, which
        // a tag's own file keeps.
        if (!tags.has(tag.name)) {
          tags.set(tag.name, tag);
          if (groups && tag.name !== name)
            (renamed ||= new Set()).add(tag.name);
          if (entry.hash !== undefined) {
            this.#hashes.set(tag.name, entry.hash);
          }
        }
      } else if (groups && name !== "tags" && name !== "components") {
        // `tags` and `components` folders stay private to their location.
        groups.push({ path, entries });
        LookupDependencies.addTagsDir(deps, path);
      }
    }
  }
}

interface Listed {
  path: string;
  entries: string[];
}

// A tag directory that failed to load, reported only when its tag is used.
class BrokenDir {
  readonly error: unknown;

  constructor(error: unknown) {
    this.error = error;
  }
}

// A tag directory with a definition, read when its tag is used.
class UnreadDir {
  readonly taglib: Taglib;
  readonly path: string;
  readonly entries: string[];

  constructor(taglib: Taglib, path: string, entries: string[]) {
    this.taglib = taglib;
    this.path = path;
    this.entries = entries;
  }
}

function readTagDir(
  name: string,
  path: string,
  entries: string[],
  taglib: Taglib,
  entry: TagDirEntry,
) {
  return taglib.classTaglibs
    ? loadClassTagDir(name, path, entries, taglib, entry)
    : loadTagDir(name, path, entries, taglib, entry);
}

// Each `taglib-imports` entry is a taglib file resolved from the importer.
function loadImports(
  taglib: Taglib,
  specs: unknown[],
  imported: Set<string>,
  deps: LookupDependencies | undefined,
) {
  const imports: Taglib[] = [];
  for (const spec of specs) {
    if (typeof spec !== "string") continue;
    // As `require` resolves it, through the file system the taglib is read by.
    const resolved = resolveRequire(taglib.fs, taglib.dirname, spec, deps);
    if (!resolved) {
      throw new Error(`Import not found: ${spec} (from ${taglib.dirname})`);
    }

    const { file: path } = resolved;
    if (nodePath.basename(path) === "package.json") {
      throw new Error(
        `taglib-imports no longer takes a package.json: list each dependency's marko.json instead (${spec} from ${taglib.dirname})`,
      );
    }
    if (imported.has(path)) continue;
    imported.add(path);
    const owner = resolved.owner ?? taglib.owner;
    const owned = owner && isWithin(owner.dir, nodePath.dirname(path));
    const inherit = owned && owner.dir === taglib.owner?.dir;
    const child = loadTaglibFile(
      path,
      {
        fs: taglib.fs,
        classTaglibs: taglib.classTaglibs,
        packageName: inherit ? taglib.packageName : undefined,
        owner: owned ? owner : undefined,
        deps,
      },
      imported,
    );
    imports.push(child);
    if (child.imports) for (const nested of child.imports) imports.push(nested);
  }

  return imports;
}

function isWithin(dir: string, path: string) {
  const rel = nodePath.relative(dir, path);
  return (
    !rel.startsWith("..") &&
    !nodePath.isAbsolute(rel) &&
    !inNodeModules(nodePath.sep + rel)
  );
}

function resolveTagsDir(taglib: Taglib, dir: unknown) {
  if (typeof dir !== "string") {
    throw new Error(
      `A tags directory must be a path; the { path, prefix } form is no longer supported. (${taglib.filePath})`,
    );
  }
  const path = nodePath.resolve(taglib.dirname, dir);
  const stats = stat(taglib.fs, path);
  if (!stats?.isDirectory()) {
    // Its lookup fails until a directory is made there.
    LookupDependencies.addStat(taglib.deps, path, stats);
    throw new Error(
      `The tags directory "${path}" does not exist. (${taglib.filePath})`,
    );
  }
  return path;
}

function loadEntry(
  name: string,
  value: unknown,
  taglib: Taglib,
  hashes: Map<string, number>,
) {
  if (typeof value === "string") {
    const filePath = nodePath.resolve(taglib.dirname, value);
    if (!exists(taglib.fs, filePath)) {
      if (taglib.deps) LookupDependencies.addMissing(taglib.deps, filePath);
      throw new Error(
        `Tag at path "${filePath}" does not exist. (${taglib.filePath})`,
      );
    }
    const json = readJSONText(taglib.fs, filePath, taglib.deps);
    hashes.set(name, hashString(json));
    const props = parseJSON(filePath, json);
    // Found by its key before its file is read, so it keeps that name.
    delete props.name;
    return loadTag(name, props, taglib, filePath);
  }

  return loadTag(name, value as Props, taglib, taglib.filePath);
}

// The `marko-tag.json` keys that give a tag directory its entry, kept as
// released (so not `migrator`); a renderer is the class API's.
const entryKeys = new Set([
  "template",
  "migrate",
  "transform",
  "transformer",
  "code-generator",
  "translate",
  "node-factory",
  "parse",
]);
const classEntryKeys = new Set([...entryKeys, "renderer"]);

// The class API's entry files in search order, each also found named for its
// tag (`<tag>.marko` for `index.marko`).
const classEntryFiles = [
  { name: "index.marko", named: "marko", type: "template" },
  { name: "renderer", named: "renderer", type: "renderer" },
  { name: "index", named: "index", type: "renderer" },
  { name: "template.marko", named: "template.marko", type: "template" },
  { name: "migrate", named: "migrate", type: "migrate" },
  { name: "code-generator", named: "code-generator", type: "translate" },
  { name: "translate", named: "translate", type: "translate" },
  { name: "node-factory", named: "node-factory", type: "parse" },
  { name: "parse", named: "parse", type: "parse" },
  { name: "transformer", named: "transformer", type: "transform" },
  { name: "transform", named: "transform", type: "transform" },
];

// The files a tag directory is read by (see `Names`); its others stay private.
const tagDirFiles = {
  names: ["marko-tag.json", "index.marko"],
  named: ["marko"],
};

// The class API's: its `marko-tag.json` and any of `classEntryFiles`.
const classTagDirFiles = {
  names: ["marko-tag.json"],
  named: [] as string[],
};
for (const entry of classEntryFiles) {
  classTagDirFiles.names.push(entry.name);
  classTagDirFiles.named.push(entry.named);
}

interface TagDirEntry {
  root: string;
  hash: number | undefined;
}

function readTagJSON(taglib: Taglib, path: string, entry: TagDirEntry) {
  const text = readJSONText(taglib.fs, path, taglib.deps);
  entry.hash = hashString(text);
  return parseJSON(path, text);
}

// A tag directory's marko-tag.json and template; a marko-tag.json without an
// entry still names a tag, reported where it is used.
function loadTagDir(
  name: string,
  dir: string,
  entries: string[],
  taglib: Taglib,
  selected: TagDirEntry,
) {
  if (entries.includes("marko-tag.json")) {
    const tagJsonPath = nodePath.join(dir, "marko-tag.json");
    const props = readTagJSON(taglib, tagJsonPath, selected);
    const template = !hasEntry(props, taglib)
      ? findTemplate(name, entries, dir)
      : undefined;
    const tag = loadTag(name, props, taglib, tagJsonPath);
    // Set past `loadTag`, which would check again that it exists.
    if (template) tag.template = template;
    return tag;
  }

  const template = findTemplate(name, entries, dir);
  if (template) return createTemplateTag(name, template, dir, taglib);
}

// Its `index.marko`, or else the file named for it.
function findTemplate(name: string, entries: string[], dir: string) {
  let named: string | undefined;
  for (const entry of entries) {
    if (entry === "index.marko") return nodePath.join(dir, entry);
    if (
      !named &&
      entry.length === name.length + 6 &&
      entry.startsWith(name) &&
      entry.endsWith(".marko")
    ) {
      named = entry;
    }
  }
  return named && nodePath.join(dir, named);
}

// A directory's entries, listed once per file system and recorded through its
// lookup when it has one.
function listDir(taglib: Taglib, dir: string, names: Names) {
  return taglib.deps
    ? LookupDependencies.list(taglib.deps, dir, names)
    : stateOf(taglib.fs).list(dir);
}

// The class API's tag directory, whose entry may be any of several files.
function loadClassTagDir(
  name: string,
  dir: string,
  entries: string[],
  taglib: Taglib,
  selected: TagDirEntry,
) {
  const tagJsonPath =
    entries.includes("marko-tag.json") && nodePath.join(dir, "marko-tag.json");
  const props = tagJsonPath ? readTagJSON(taglib, tagJsonPath, selected) : {};
  let template: string | undefined;
  if (!hasEntry(props, taglib)) {
    let found = false;
    for (const { name: file, named, type } of classEntryFiles) {
      const entry =
        findEntry(entries, file) || findNamedEntry(entries, name, named);
      if (entry) {
        const path = nodePath.join(dir, entry);
        // Set past `loadTag`, which would check again that it exists.
        if (type === "template") template = path;
        else {
          props[type] = path;
          if (type !== "renderer") {
            // The digest tracks the chosen hook without resolving or loading it.
            selected.hash = new Hash()
              .updateNumber(selected.hash ?? 0)
              .update(type)
              .update("\0")
              .update(path.slice(selected.root.length))
              .digest();
          }
        }
        found = true;
        break;
      }
    }
    if (!found && !tagJsonPath) return;
  }

  const tag = loadTag(name, props, taglib, tagJsonPath || dir);
  if (template) tag.template = template;
  return tag;
}

// The entry named `file`, else the first named it with an extension.
function findEntry(entries: string[], file: string) {
  for (const entry of entries) {
    if (
      entry === file ||
      (entry.lastIndexOf(".") === file.length && entry.startsWith(file))
    )
      return entry;
  }
}

// As `findEntry`, for `file` named for its tag (`<name>.<file>`).
function findNamedEntry(entries: string[], name: string, file: string) {
  const start = name.length + 1;
  const length = start + file.length;
  for (const entry of entries) {
    if (
      entry[name.length] === "." &&
      entry.startsWith(name) &&
      entry.startsWith(file, start) &&
      (entry.length === length || entry.lastIndexOf(".") === length)
    )
      return entry;
  }
}

function hasEntry(props: Props, taglib: Taglib) {
  const keys = taglib.classTaglibs ? classEntryKeys : entryKeys;
  for (const key in props) if (props[key] && keys.has(key)) return true;
  return false;
}
