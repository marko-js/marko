import type { EncodedAccessor } from "../../common/types";
import {
  _action as action,
  _draft as draft,
  claimActs,
  openDispatchAct,
  renderClaimed,
  withActs,
} from "../action";
import { installDispatchActs } from "../event";
import type { SignalFn } from "../signals";
import { installActs, patchFills } from "./apply";

// Main's `<action>` and `<draft>`, as a patch build runs them: a link click's or submit's
// handlers run in an act the `patch()` a router starts in that dispatch claims.
function withPatchActs<T>(helper: T) {
  withActs(helper);
  installActs(claimActs, renderClaimed);
  installDispatchActs(openDispatchAct);
  return helper;
}

export const _action = /*@__PURE__*/ withPatchActs(action);
export const _draft = /*@__PURE__*/ withPatchActs(draft);
// A draft that follows client state has no fill.
export const _fill_draft = /*@__PURE__*/ withPatchActs(
  (key: string, id: EncodedAccessor, fn?: SignalFn) =>
    (patchFills[key] = draft<unknown>(id, fn)),
);
export { _action as _action_resume, _fill_draft as _fill_draft_resume };
