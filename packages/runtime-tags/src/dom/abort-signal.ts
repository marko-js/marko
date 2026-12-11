import { AccessorProp, type Scope, type Subscription } from "../common/types";
import { queueEffect, rendering } from "./queue";

export function $signalReset(scope: Scope, id: string | number) {
  const ctrl = scope[AccessorProp.AbortControllers]?.[id];
  if (ctrl) {
    scope[AccessorProp.AbortControllers]![id] = undefined;
    // Deferred so `onabort` cannot run user code mid render; a destroy from
    // outside a render has no effect flush to defer to.
    if (rendering) queueEffect(ctrl as any, abort as any);
    else abort(ctrl);
  }
}

export function $signal(scope: Scope, id: string | number) {
  abortsEnabled = 1;
  trackCleanup(scope);

  return ((scope[AccessorProp.AbortControllers] ||= {})[id] ||=
    new AbortController()).signal!;
}

/** Runs `abort` as a destroyed scope's `$signal` would fire, without creating one. */
export function onAbort(scope: Scope, id: string | number, abort: () => void) {
  abortsEnabled = 1;
  trackCleanup(scope);
  (scope[AccessorProp.AbortControllers] ||= {})[id] = { abort };
}

/** Enrols `scope` with its branch so destroying the branch cleans it up. */
export function trackCleanup<S extends Scope>(
  scope: S,
  subscribers?: Subscription<S>,
) {
  const branch = scope[AccessorProp.ClosestBranch];
  if (branch) (branch[AccessorProp.AbortScopes] ||= new Set()).add(scope);
  if (subscribers) {
    subscriptionsEnabled = 1;
    (scope[AccessorProp.Subscriptions] ||= []).push(subscribers);
  }
}

// Teardown-sweep latches for `scope.ts`, written only here: like
// `branchesEnabled`, they fold away with their writers, and the sweeps with them.
export let abortsEnabled: undefined | 1;
export let subscriptionsEnabled: undefined | 1;

function abort(ctrl: { abort(): void }) {
  ctrl.abort();
}
