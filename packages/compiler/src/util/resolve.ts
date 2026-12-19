import nodePath from "path";

import { type ResolveOptions, resolveSync } from "resolve-sync";

import {
  CompileDependencies,
  inNodeModules,
  LookupDependencies,
  stateOf,
} from "../taglib/dependencies";
import { isProps } from "../taglib/json";
import { type FileSystem, isFile, realpath, stat } from "./fs";

type ResolveFS = NonNullable<ResolveOptions["fs"]>;

// Each file system as resolve-sync reads it, reused by every resolution.
const resolveFileSystems = new WeakMap<FileSystem, ResolveFS>();

// resolve-sync uses forward slashes. Watch paths use the host separator.
const normalizePath =
  nodePath.sep === "\\"
    ? (file: string) => file.replaceAll("/", "\\")
    : (file: string) => file;

/** The entry field `require` reads, for resolutions that follow it. */
export const mainField = ["main"];

/**
 * Where a resolution from `dir` starts: its real location, as Node resolves
 * from, or where it would be when it does not exist (eg a virtual source).
 */
export function resolveFrom(fs: FileSystem, dir: string) {
  let real = dir;
  try {
    real = realpath(fs, dir);
  } catch {
    // ignore
  }
  return nodePath.join(real, "_");
}

/**
 * The file system as resolve-sync reads it, so it resolves what the compile
 * reads, recording what it reads in `deps` when given.
 */
export function resolveFS(fs: FileSystem, deps?: LookupDependencies) {
  if (deps) return recordingFS(fs, deps);
  let resolveFS = resolveFileSystems.get(fs);
  if (!resolveFS) {
    resolveFileSystems.set(
      fs,
      (resolveFS = {
        isFile: (file) => isFile(fs, file),
        readPkg: (file) => {
          try {
            return JSON.parse(fs.readFileSync(file, "utf8"));
          } catch {
            return undefined;
          }
        },
        realpath: (file) => realpath(fs, file),
      }),
    );
  }
  return resolveFS;
}

function hasProtocol(id: string) {
  return /^[a-z][a-z0-9+.-]*:/i.test(id);
}

// Installed packages stay resolved until an install. A workspace package can
// redirect an import by editing its manifest, even while both files exist.
export function resolveImport(
  fs: FileSystem,
  dir: string,
  request: string,
  deps: CompileDependencies,
  browser = false,
) {
  const { imports, workspaceImports, taglibs } = stateOf(fs);
  const key = dir + (browser ? "\0browser\0" : "\0") + request;
  const cached = imports.get(key);
  if (cached) return cached;
  const linked = workspaceImports.get(key);
  if (linked) {
    for (const manifest of linked.manifests)
      CompileDependencies.addFile(deps, manifest);
    if (linked.missing)
      for (const path of linked.missing)
        CompileDependencies.addMissing(deps, path);
    return linked.filename;
  }
  const resolver = resolveFS(fs);
  let manifests: string[] | undefined;
  let missing: string[] | undefined;
  let packageDir: string | undefined;
  let realDir: string;
  const resolved =
    resolveSync(request, {
      from: resolveFrom(fs, dir),
      silent: true,
      browser,
      // A client may depend on a package named after a Node builtin (events,
      // buffer, ...). Only explicit protocols like node: stay external.
      external: browser ? hasProtocol : undefined,
      fs: {
        isFile(file) {
          if (resolver.isFile(file)) return true;
          // realpath cannot resolve a missing export. Its package.json gives
          // us the workspace directory to watch even under node_modules.
          if (packageDir && file.startsWith(packageDir)) {
            const path = nodePath.join(realDir, file.slice(packageDir.length));
            (missing ||= []).push(path);
            CompileDependencies.addMissing(deps, path);
          }
          return false;
        },
        realpath: resolver.realpath,
        readPkg(file) {
          const manifest = realpath(fs, file);
          packageDir = undefined;
          if (!inNodeModules(manifest)) {
            packageDir = file.slice(0, -"package.json".length);
            realDir = nodePath.dirname(manifest);
            (manifests ||= []).push(manifest);
            CompileDependencies.addFile(deps, manifest);
          }
          return resolver.readPkg(file);
        },
      },
    }) || undefined;
  if (resolved) {
    if (!manifests && inNodeModules(resolved)) imports.set(key, resolved);
    // Only projects report changes. Legacy callers re-resolve mutable imports.
    else if (taglibs)
      workspaceImports.set(key, {
        filename: resolved,
        manifests: manifests || [],
        missing,
      });
  }
  return resolved;
}

// Keep only the fields used by installed tag digests and imports, once per package.
export function installedPackage(fs: FileSystem, dir: string) {
  const { installedPackages } = stateOf(fs);
  let info = installedPackages.get(dir);
  if (!info) {
    const manifest = resolveFS(fs).readPkg(nodePath.join(dir, "package.json"));
    const pkg = isProps(manifest) ? manifest : undefined;
    info = {
      version: typeof pkg?.version === "string" ? pkg.version : "",
      exports: pkg?.exports,
    };
    installedPackages.set(dir, info);
  }
  return info;
}

export interface ResolvedPackage {
  dir: string;
  version?: string;
}

/** A taglib's file and the package whose manifest resolved it, including redirected exports. */
export function resolveRequire(
  fs: FileSystem,
  dir: string,
  request: string,
  deps?: LookupDependencies,
) {
  const resolution: { owner?: ResolvedPackage } = {};
  const file = resolveSync(request, {
    from: resolveFrom(fs, dir),
    require: true,
    fields: mainField,
    silent: true,
    fs: deps ? recordingFS(fs, deps, resolution) : resolveFS(fs),
  });
  if (file) return { file, owner: resolution.owner };
}

// The real manifest and missing exports of a linked package can change between lookups.
function recordingFS(
  fs: FileSystem,
  deps: LookupDependencies,
  resolution?: { owner?: ResolvedPackage },
): ResolveFS {
  let linked: string | undefined;
  let realDir: string;
  return {
    isFile(file) {
      file = normalizePath(file);
      const stats = stat(fs, file);
      if (linked && file.startsWith(linked)) {
        file = nodePath.join(realDir, file.slice(linked.length));
      }
      if (!inNodeModules(file)) {
        if (stats) LookupDependencies.addFound(deps, file);
        else LookupDependencies.addMissing(deps, file);
      }
      return !!stats && !stats.isDirectory();
    },
    readPkg(file) {
      file = normalizePath(file);
      const manifest = realpath(fs, file);
      linked = undefined;
      if (!inNodeModules(manifest)) {
        LookupDependencies.addFile(deps, manifest);
        if (manifest !== file) {
          linked = file.slice(0, -"package.json".length);
          realDir = nodePath.dirname(manifest);
        }
      }
      if (!resolution) return resolveFS(fs).readPkg(file);
      const manifests = LookupDependencies.manifests(deps);
      let pkg = manifests.get(manifest);
      if (!pkg) {
        pkg = resolveFS(fs).readPkg(manifest);
        manifests.set(manifest, pkg);
      }
      const version =
        pkg && typeof pkg === "object" && "version" in pkg && pkg.version;
      resolution.owner = {
        dir: nodePath.dirname(manifest),
        version: typeof version === "string" ? version : "",
      };
      return pkg;
    },
    realpath: (file) => realpath(fs, file),
  };
}
