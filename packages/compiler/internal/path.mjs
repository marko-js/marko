// Browser templates use POSIX paths. With no working directory, resolve against /.
const SLASH = 47;

export const sep = "/";
export default {
  sep,
  isAbsolute,
  join,
  resolve,
  relative,
  dirname,
  basename,
  extname,
};

export function isAbsolute(path) {
  return path.charCodeAt(0) === SLASH;
}

export function join(...paths) {
  const joined = paths.filter(Boolean).join("/");
  if (!joined) return ".";
  const absolute = isAbsolute(joined);
  let normalized = segments(joined, !absolute).join("/");
  if (!normalized && !absolute) normalized = ".";
  if (normalized && joined.charCodeAt(joined.length - 1) === SLASH) {
    normalized += "/";
  }
  return absolute ? "/" + normalized : normalized;
}

export function resolve(...paths) {
  let resolved = "";
  for (let i = paths.length; i-- && !isAbsolute(resolved);) {
    if (paths[i]) resolved = resolved ? paths[i] + "/" + resolved : paths[i];
  }
  return "/" + segments(resolved, false).join("/");
}

export function relative(from, to) {
  const fromParts = segments(resolve(from), false);
  const toParts = segments(resolve(to), false);
  let common = 0;
  while (
    common < fromParts.length &&
    common < toParts.length &&
    fromParts[common] === toParts[common]
  ) {
    common++;
  }
  const up = fromParts.length - common;
  return [...Array(up).fill(".."), ...toParts.slice(common)].join("/");
}

export function dirname(path) {
  const end = trimEnd(path);
  if (!end) return ".";
  const slash = path.lastIndexOf("/", end - 1);
  if (slash === -1) return ".";
  return slash === 0 ? "/" : path.slice(0, slash);
}

export function basename(path, ext) {
  const end = trimEnd(path);
  const base = path.slice(path.lastIndexOf("/", end - 1) + 1, end);
  return ext && base !== ext && base.endsWith(ext)
    ? base.slice(0, -ext.length)
    : base;
}

export function extname(path) {
  const base = basename(path);
  const dot = base.lastIndexOf(".");
  return dot > 0 && base !== ".." ? base.slice(dot) : "";
}

// The path's end, without trailing slashes but the root's.
function trimEnd(path) {
  let end = path.length;
  while (end > 1 && path.charCodeAt(end - 1) === SLASH) end--;
  return end;
}

// The path's segments, `.` and `..` resolved: `..` above the start is kept when
// `aboveStart`, else dropped, as above the root.
function segments(path, aboveStart) {
  const result = [];
  for (const segment of path.split("/")) {
    if (!segment || segment === ".") continue;
    if (segment !== "..") result.push(segment);
    else if (result.length && result[result.length - 1] !== "..") result.pop();
    else if (aboveStart) result.push("..");
  }
  return result;
}
