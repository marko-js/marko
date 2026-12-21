import { toArray } from "../../common/opt";
import {
  AccessorPrefix,
  BoundFnProp,
  PatchKey,
  RenderDataProp,
  type Scope,
} from "../../common/types";
import { _resumed, installBoundFnRevive } from "../resume";
import { getLoopItem, type PatchHop, patchers, renderData } from "./apply";
import { installBindFn, makeBoundFn } from "./bind.feat";
import "./marked-write.feat";
import { filledReferences } from "./signals";

// Where a page compares a bound function's identity (a marked slot, a fill, a
// function with filled references), a bind marks its slot only for a new one.
patchers[PatchKey.Bind] = (scope, accessor, entry) =>
  patchers[PatchKey.MarkedWrite]!(scope, accessor, makeBoundFn(scope, entry));

// The function resume revives for an owner is that owner's, until a bind makes
// another.
installBoundFnRevive(
  (id, owner) =>
    (owner[AccessorPrefix.BoundFn + id] = [
      -1,
      (_resumed[id] as (owner: Scope) => unknown)(owner),
    ])[BoundFnProp.Function],
);

// Each owner shares one function per registration. Check its reads even on
// the first bind, so only later changes replace it.
installBindFn((owner, entry) => {
  const hops = toArray<PatchHop>(entry);
  const id = hops.pop() as string;
  for (const hop of hops) {
    owner =
      typeof hop === "string"
        ? (owner[hop] as Scope)
        : getLoopItem(owner, hop[0], hop[1])!;
  }
  const bound = (owner[AccessorPrefix.BoundFn + id] ||= []) as [
    response?: unknown,
    fn?: unknown,
    globals?: Record<string, unknown>,
  ];
  const response = renderData[RenderDataProp.PatchResponse];
  if (
    bound[BoundFnProp.Response] !== response &&
    (filledReferences[id]?.(owner) || !bound[BoundFnProp.Function])
  ) {
    bound[BoundFnProp.Response] = response;
    bound[BoundFnProp.Function] = (_resumed[id] as (owner: Scope) => unknown)(
      owner,
    );
  }
  return bound[BoundFnProp.Function];
});
