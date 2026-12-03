import {
  _action as action,
  _draft as draft,
  claimActs,
  openDispatchAct,
  wrapFlushForActs,
} from "../action";
import { installDispatchActs } from "../event";
import type { SignalFn } from "../signals";
import { installClaimActs } from "./apply";

// Main's `<action>` and `<draft>`, as a patch build runs them: a `patch()` claims
// their acts, and a link click's or submit's handlers change a draft in an act.
export function _action(...args: Parameters<typeof action>) {
  installClaimActs(claimActs);
  return action(...args);
}

export function _draft<T>(id: Parameters<typeof draft>[0], fn?: SignalFn) {
  installClaimActs(claimActs);
  installDispatchActs(openDispatchAct);
  wrapFlushForActs();
  return draft<T>(id, fn);
}

export { _action as _action_resume };
