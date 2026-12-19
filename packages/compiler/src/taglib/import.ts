import path from "path";

import type { TagDefinition } from "@marko/compiler/babel-utils";
import { relativeImportPath } from "relative-import-path";
import { exports as resolveExports } from "resolve.exports";

import type { FileSystem } from "../util/fs";
import { installedPackage } from "../util/resolve";

const REG_NODE_MODULES = /[\\/]node_modules[\\/]/;

/** What a template at `from` imports `request` by (a path, or a request as given), as compiled. */
export function resolveRelativePathFrom(
  from: string,
  request: string,
  tagDef: TagDefinition | undefined,
  optimize: boolean,
  fs: FileSystem,
) {
  if (path.isAbsolute(request)) {
    // Generated imports must resolve by path, even across package boundaries.
    if (request.includes(virtualQuery)) return getVirtualPath(from, request);
    request =
      packageImportPath(from, tagDef, request, fs) ||
      relativeImportPath(from, request);
  }

  if (optimize) {
    request = request.replace(
      /(^|\/node_modules\/)marko\/src\//,
      "$1marko/dist/",
    );
  }

  return request;
}

export const virtualQuery = "?marko-virtual=";

/**
 * Keep the exact path relative to the importer, including `node_modules`.
 * `relativeImportPath` can shorten two installed versions to the same request
 * or name a private file the package doesn't export.
 * Across drives only an absolute request can identify the file.
 */
export function getVirtualPath(from: string, to: string) {
  const sep = from[0] === "/" ? "/" : "\\";
  // Through the last separator the two share: the directory both are in. A Windows
  // drive letter may differ in case, naming the same drive.
  let i = 0;
  if (sep === "\\") {
    if (from[0].toLowerCase() !== to[0].toLowerCase())
      return to.replaceAll(sep, "/");
    i = 1;
  }
  let shared = 0;
  for (; i < from.length && from[i] === to[i]; i++) {
    if (from[i] === sep) shared = i + 1;
  }
  let up = "";
  for (
    let i = from.indexOf(sep, shared);
    i !== -1;
    i = from.indexOf(sep, i + 1)
  ) {
    up += "../";
  }
  const down = to.slice(shared);
  return (up || "./") + (sep === "/" ? down : down.replaceAll(sep, "/"));
}

/**
 * A tag installed into `node_modules` is imported through the name its package was
 * resolved by, since its path is a realpath which may not be importable at all.
 */
function packageImportPath(
  from: string,
  tagDef: TagDefinition | undefined,
  request: string,
  fs: FileSystem,
) {
  if (!tagDef?.packageName || !REG_NODE_MODULES.test(request)) return;

  const packageRoot = tagDef.packageRoot!;
  // Within the package we stay relative, both because it always resolves and
  // because a self reference would only work if the package exports the tag.
  if (!isWithin(packageRoot, request) || isWithin(packageRoot, from)) return;

  const subPath = path.relative(packageRoot, request).split(path.sep).join("/");
  const pkg = installedPackage(fs, packageRoot);
  if (pkg.exports != null) {
    // A private or redirected subpath must still reach the file discovery found.
    const target = "./" + subPath;
    try {
      if (resolveExports(pkg, target)?.[0] === target)
        return tagDef.packageName + "/" + subPath;
    } catch {
      // No matching export.
    }
    return getVirtualPath(from, request);
  }
  return tagDef.packageName + "/" + subPath;
}

function isWithin(dir: string, filename: string) {
  const rel = path.relative(dir, filename);
  // `path.relative` walks out of the dir with `..`, or returns an absolute path
  // when it cannot relate the two at all, eg across windows drives.
  return (
    !!rel &&
    rel !== ".." &&
    !rel.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(rel)
  );
}
