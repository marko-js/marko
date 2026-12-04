import {
  _action as action,
  _draft as draft,
  claimActs,
  installRenders,
  renderClaimed,
  routeDispatchActs,
  wrapFlushForActs,
} from "../action";
import type { SignalFn } from "../signals";
import {
  installClaimActs,
  installClaimRenders,
  installRouteActs,
} from "./apply";

// Main's `<action>` and `<draft>`, as a patch build runs them: a `patch()` claims an
// action's acts, and a draft a routed handler changes shows that act pending.
export function _action(...args: Parameters<typeof action>) {
  installClaimActs(claimActs);
  installClaimRenders(renderClaimed);
  installRouteActs(routedActs);
  return action(...args);
}

export function _draft<T>(id: Parameters<typeof draft>[0], fn?: SignalFn) {
  installRenders();
  installClaimRenders(renderClaimed);
  installRouteActs(routedActs);
  return draft<T>(id, fn);
}

export { _action as _action_resume };

// What a router's `routeActs()` installs where these tags can observe an act: a
// routed link click's or submit's handlers run in an act its patch claims, rendered
// in the frame.
function routedActs() {
  installClaimActs(claimActs);
  routeDispatchActs();
  wrapFlushForActs();
}
