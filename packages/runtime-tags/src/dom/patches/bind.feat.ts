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
  setupPatchers,
} from "./apply";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.Bind]: OwnerBound;
    [PatchKey.BindFill]: OwnerBound;
  }
}

// A registration bound to its owner: its id behind a `^` per hop up, then one
// slot, the hops down to an owner below (a `<return>`) or content's locals.
export type OwnerBound =
  | string
  | [registryId: string, downOrLocals: PatchHop[] | Scope];

patchers[PatchKey.Bind] = setupPatchers[PatchKey.Bind] = (
  scope,
  accessor,
  entry,
) => (scope[accessor] = makeBoundFn(scope, entry));
// A fill with a bound value, applied by the fill patcher, which the template registering
// its fill links (so a `@catch` routes its throw as any fill's).
patchers[PatchKey.BindFill] = setupPatchers[PatchKey.BindFill] = (
  scope,
  key,
  entry,
) => patchers[PatchKey.Fill]!(scope, key, makeBoundFn(scope, entry));

// Any other bound registration is its scope's path from the page root, walked once its flush
// applied and kept (a later patch may remove it); one over render-only locals takes those.
installBindRef((root, path, id, bound, locals) => {
  let owner: Scope | undefined;
  const resolve = (_?: Scope) => {
    if (!owner) {
      owner = root;
      for (const hop of path) {
        if (owner) {
          // Only an accessor's miss waits, behind the entries queued on the try still counting it,
          // walking again as it lands; in a caught `<try>` it finds none and stays unresolved.
          const byAccessor = typeof hop === "string";
          const next: Scope | undefined = byAccessor
            ? owner[hop]
            : getLoopItem(owner, hop[0], hop[1]);
          next || !byAccessor || bindRefWait?.(owner, resolve, 1);
          owner = next;
        }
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
// record keeps one (`patches/marked-bind`).
let makeBoundFn = (owner: Scope, entry: OwnerBound) => {
  const id = typeof entry === "string" ? entry : entry[0];
  let up = 0;
  // Hops down are an array, content's locals an object: only the record walks hops.
  if (MARKO_DEBUG && typeof entry !== "string" && Array.isArray(entry[1])) {
    throw new Error(
      'A bind with hops down reached a page without "patches/marked-bind".',
    );
  }
  for (; id[up] === "^"; up++) owner = owner[AccessorProp.Owner]!;
  const factory = _resumed[id.slice(up)] as (
    owner: Scope,
    local?: unknown,
  ) => unknown;
  // Content takes its local values beside its owner; a function's ride its
  // reference, which binds it to one scope as main does (`installBindRef`).
  return id === entry ? factory(owner) : factory(owner, entry[1]);
};
export function installBoundFnResolver(resolve: typeof makeBoundFn) {
  makeBoundFn = resolve;
}
