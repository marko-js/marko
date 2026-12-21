import {
  AccessorProp,
  PatchKey,
  RendererProp,
  type Scope,
} from "../../common/types";
import { queueEffect } from "../queue";
import "./write.feat";
import type { Renderer } from "../renderer";
import { _resumed, getRegisteredWithScope } from "../resume";
import {
  bindRefWait,
  getLoopItem,
  installBindRef,
  type PatchHop,
  patchers,
} from "./apply";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.Bind]: OwnerBound;
    [PatchKey.BindFill]: OwnerBound;
  }
}

// A registration bound to its owner: its id behind a `^` per hop up, as an array where
// hops down to an owner below (a `<return>`) come between.
export type OwnerBound = string | PatchHop[];

patchers[PatchKey.Bind] = (scope, accessor, entry) =>
  (scope[accessor] = makeBoundFn(scope, entry));
// A fill with a bound value, applied by the fill patcher, which the template registering
// its fill links (so a `@catch` routes its throw as any fill's).
patchers[PatchKey.BindFill] = (scope, key, entry) =>
  patchers[PatchKey.Fill]!(scope, key, makeBoundFn(scope, entry));

// Any other bound registration is its scope's path from the page root, walked once its flush
// applied and kept (a later patch may remove it); one over render-only locals takes those.
installBindRef((root, path, id, bound, locals) => {
  let owner: Scope | undefined;
  const resolve = (_?: Scope) => {
    if (!owner) {
      owner = root;
      for (const hop of path) {
        // Only an accessor's miss waits, behind the entries queued on the try still counting it,
        // walking again as it lands; in a caught `<try>` it finds none and stays unresolved.
        owner &&=
          typeof hop === "string"
            ? bindRefWait
              ? (owner[hop] as Scope) || bindRefWait(owner, resolve, 1)
              : (owner[hop] as Scope)
            : getLoopItem(owner, hop[0], hop[1]);
      }
    }
    return owner!;
  };
  queueEffect(root, resolve);
  return bound === 1
    ? Object.defineProperty(
        // No owner yet (its scope may not exist): the getter takes the one the walk keeps. The
        // factory counts its values as closure levels, so a missing local passes none.
        locals
          ? (_resumed[id] as (owner: undefined, locals: Scope) => Renderer)(
              undefined,
              locals,
            )
          : (_resumed[id] as () => Renderer)(),
        RendererProp.Owner,
        { get: resolve },
      )
    : (...args: unknown[]) =>
        getRegisteredWithScope<(...args: unknown[]) => unknown>(
          bound ? ((bound[AccessorProp.Owner] = resolve()), bound) : resolve(),
          id,
        )(...args);
});

// A bind makes its function anew; where a page compares identity, its owner's
// record keeps one, and alone walks hops down (`patches/marked-bind`).
let bindFn: ((owner: Scope, entry: OwnerBound) => unknown) | undefined;
export function installBindFn(bind: NonNullable<typeof bindFn>) {
  bindFn = bind;
}
export const makeBoundFn = (owner: Scope, entry: OwnerBound) => {
  if (MARKO_DEBUG && typeof entry !== "string" && !bindFn) {
    throw new Error(
      'A bind with hops down reached a page without "patches/marked-bind".',
    );
  }
  let up = 0;
  for (; entry[up] === "^"; up++) owner = owner[AccessorProp.Owner]!;
  return bindFn
    ? bindFn(owner, entry.slice(up))
    : (_resumed[entry.slice(up) as string] as (owner: Scope) => unknown)(owner);
};
