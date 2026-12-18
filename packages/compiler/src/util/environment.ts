import nodeFS from "fs";
import { createRequire } from "module";
import path from "path";

/** A package.json, with its directory as `__dirname`. */
export interface PackageJSON extends Record<string, unknown> {
  __dirname: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

interface ReadsFiles {
  readFileSync(path: string, encoding: "utf8"): string;
}

// A browser has no Node `process` (a bundler's stand-in has no `versions.node`),
// and loads no modules at compile time.
const hasNode =
  typeof process === "object" && typeof process.versions?.node === "string";

let processCwd = "/";
let processPackage: PackageJSON | null = null;
if (hasNode) {
  try {
    processCwd = process.cwd();
    processPackage = getRootPackage(processCwd, nodeFS);
  } catch {
    // ignore
  }
}

/** The process's working directory, which paths in messages are relative to: `/` in a browser. */
export const cwd = processCwd;
/** The package.json at or above `cwd`: the legacy API's project. */
export const pkg = processPackage;
/** `pkg`'s directory, else `cwd`. */
export const root = processPackage ? processPackage.__dirname : processCwd;

// One `require` per directory, so its realpath is looked up once; Node caches
// the resolutions themselves.
const requires = new Map<string, NodeJS.Require>();

/** `request` resolved from `from` (`root` by default) as Node's `require` would. */
export function resolve(request: string, from = root): string {
  if (!hasNode) {
    throw new Error(
      `@marko/compiler: cannot load "${request}": a browser compile loads no modules.`,
    );
  }
  return getRequire(from).resolve(request);
}

/** `resolve`, or `undefined` when `request` resolves to nothing. */
export function tryResolve(request: string, from = root): string | undefined {
  try {
    return resolve(request, from);
  } catch {
    return undefined;
  }
}

/** Loads the module `resolve` gave. */
export function load(file: string): unknown {
  return getRequire(path.dirname(file))(file);
}

/** The extensions `require` loads, those hooks register included; none in a browser. */
export function requireExtensions(): Record<string, unknown> | undefined {
  return hasNode ? getRequire(root).extensions : undefined;
}

/**
 * The nearest package.json at or above `dir` that names a package or its
 * dependencies, read through `fileSystem`.
 */
export function getRootPackage(
  dir: string,
  fileSystem: ReadsFiles,
): PackageJSON | null {
  while (true) {
    const found = readPackage(dir, fileSystem);
    if (found) return found;
    const parent = path.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}

/**
 * The package.json in `dir`, skipped when it only marks a module type, as
 * `{"type":"module"}` does.
 */
export function readPackage(
  dir: string,
  fileSystem: ReadsFiles,
): PackageJSON | null {
  let source: string;
  try {
    source = fileSystem.readFileSync(path.join(dir, "package.json"), "utf8");
  } catch {
    return null;
  }
  let found;
  try {
    found = JSON.parse(source);
    if (!found || typeof found !== "object" || Array.isArray(found)) {
      throw new SyntaxError("Expected a JSON object");
    }
  } catch (cause) {
    throw new SyntaxError(
      `Invalid ${path.join(dir, "package.json")}: ${(cause as Error).message}`,
      { cause },
    );
  }
  if (
    found.name ||
    found.version ||
    found.dependencies ||
    found.devDependencies ||
    found.peerDependencies
  ) {
    found.__dirname = dir;
    return found;
  }
  return null;
}

function getRequire(dir: string) {
  let req = requires.get(dir);
  if (!req) {
    requires.set(dir, (req = createRequire(path.join(realpath(dir), "_"))));
  }
  return req;
}

// Resolves from where a symlinked directory really lives, as Node does for a
// module's own requires; a directory not on disk resolves as written.
function realpath(dir: string) {
  try {
    return nodeFS.realpathSync(dir);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
    return path.resolve(dir);
  }
}
