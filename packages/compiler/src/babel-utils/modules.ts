import { load, resolve, tryResolve } from "../util/environment";

/** `request` resolved from `from` as Node's `require` would, or `undefined`; a browser compile resolves none. */
export function resolveModule(request: string, from: string) {
  return tryResolve(request, from);
}

/** The module `request` names, resolved from `from` as Node's `require` would; a browser compile loads none. */
export function loadModule(request: string, from: string): unknown {
  return load(resolve(request, from));
}
