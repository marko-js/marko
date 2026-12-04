import {
  _action as action,
  _draft as draft,
  claimActs,
  installShowing,
  openDispatchAct,
  wrapFlushForActs,
} from "../action";
import { installDispatchActs } from "../event";
import type { SignalFn } from "../signals";
import { installClaimActs } from "./apply";

/** A router calls it once as it installs: a link click's or submit's handlers then
 * run in an act the `patch()` their navigation starts claims, and render in the frame.
 * @experimental The patch protocol may change in a minor release. */
export function routeActs() {
  installClaimActs(claimActs);
  installDispatchActs(openDispatchAct);
  wrapFlushForActs();
}

// Main's `<action>` and `<draft>`, as a patch build runs them: a `patch()` claims an
// action's acts, and a draft a routed handler changes shows that act pending.
export function _action(...args: Parameters<typeof action>) {
  installClaimActs(claimActs);
  return action(...args);
}

export function _draft<T>(id: Parameters<typeof draft>[0], fn?: SignalFn) {
  installShowing();
  return draft<T>(id, fn);
}

export { _action as _action_resume };
