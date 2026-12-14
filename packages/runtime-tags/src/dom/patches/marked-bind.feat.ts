import {
  AccessorPrefix,
  AccessorProp,
  BoundFnProp,
  PatchKey,
  RenderDataProp,
  type Scope,
} from "../../common/types";
import { _resumed, installBoundFnRevive } from "../resume";
import { getLoopItem, patchers, renderData } from "./apply";
import { installBoundFnResolver, type OwnerBound } from "./bind.feat";
import { filledReferences } from "./signals";

// Where a page compares a bound function's identity (a marked slot, a fill, a
// function with filled references), a bind marks its slot only for a new one.
installBoundFnRevive(reviveBoundFn);
installBoundFnResolver(resolveBoundFn);

// The function resume revives for an owner is that owner's, until a bind makes
// another.
function reviveBoundFn(id: string, owner: Scope) {
  return (owner[AccessorPrefix.BoundFn + id] = [
    -1,
    (_resumed[id] as (owner: Scope) => unknown)(owner),
  ])[BoundFnProp.Function];
}
patchers[PatchKey.Bind] = (scope, accessor, entry) => {
  const fn = resolveBoundFn(scope, entry);
  if (scope[accessor] !== fn) {
    scope[AccessorPrefix.PatchChanged + accessor] =
      renderData[RenderDataProp.PatchResponse];
    scope[accessor] = fn;
  }
};

// One function per owner and registration, as resume revived it or a bind made
// it, made anew once per response a reference changed in; locals make it anew.
function resolveBoundFn(owner: Scope, entry: OwnerBound) {
  const id = typeof entry === "string" ? entry : entry[0];
  let up = 0;
  let local = typeof entry === "object" && entry[1];
  for (; id[up] === "^"; up++) owner = owner[AccessorProp.Owner]!;
  // The hops down to an owner below (a `<return>`), else content's locals.
  if (Array.isArray(local)) {
    for (const hop of local) {
      owner =
        typeof hop === "string"
          ? (owner[hop] as Scope)
          : getLoopItem(owner, hop[0], hop[1])!;
    }
    local = false;
  }
  const registryId = id.slice(up);
  if (local) {
    return (_resumed[registryId] as (owner: Scope, local: Scope) => unknown)(
      owner,
      local,
    );
  }
  const bound = (owner[AccessorPrefix.BoundFn + registryId] ||= []) as [
    response?: unknown,
    fn?: unknown,
    globals?: Record<string, unknown>,
  ];
  const response = renderData[RenderDataProp.PatchResponse];
  if (
    !bound[BoundFnProp.Function] ||
    (bound[BoundFnProp.Response] !== response &&
      filledReferences[registryId]?.(owner, response))
  ) {
    bound[BoundFnProp.Response] = response;
    bound[BoundFnProp.Function] = (
      _resumed[registryId] as (owner: Scope) => unknown
    )(owner);
  }
  return bound[BoundFnProp.Function];
}
