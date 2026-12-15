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
// A draft registers its signal as the fill under its key: one no patch fills has none and
// registers under `undefined`, which no entry names. The signal takes a source as a render.
export const _draft = /*@__PURE__*/ withPatchActs(
  (id: EncodedAccessor, fn?: SignalFn, key?: string) =>
    (patchFills[key!] = draft<unknown>(id, fn)),
);
export { _action as _action_resume, _draft as _draft_resume };
