import { AccessorProp, type BranchScope, type Scope } from "../common/types";
import {
  $signalReset,
  abortsEnabled,
  subscriptionsEnabled,
} from "./abort-signal";
import { insertChildNodes, removeChildNodes } from "./dom";
import { runId } from "./queue";

let nextScopeId = 1e6; // Intentionally high to avoid conflict with server rendered ids.
let collectingScopes: Scope[] | undefined;

export function createScope(
  $global: Scope[typeof AccessorProp.Global],
  closestBranch?: BranchScope,
): Scope {
  const scope = {
    [AccessorProp.Id]: nextScopeId++,
    [AccessorProp.Gen]: runId,
    [AccessorProp.ClosestBranch]: closestBranch,
    [AccessorProp.Global]: $global,
  } as Scope;

  collectingScopes?.push(scope);
  return scope;
}

export function syncGen(scope: Scope) {
  scope[AccessorProp.Gen] = runId;
}

export function _debug_assert_init(scope: Scope, accessor: string) {
  if (scope[AccessorProp.Gen] === runId || !(accessor in scope)) {
    try {
      // @ts-expect-error create a browser uninitialized variable error, and then update the message.
      __UNINITIALIZED__;
      const __UNINITIALIZED__ = 1;
    } catch (err: any) {
      err.message = err.message.replaceAll("__UNINITIALIZED__", accessor);
      throw err;
    }
    throw new ReferenceError(
      `Cannot access '${accessor}' before initialization`,
    );
  }
  return scope[accessor];
}

export function collectScopes(fn: () => void) {
  const prev = collectingScopes;
  collectingScopes = [];
  try {
    fn();
    return collectingScopes;
  } finally {
    collectingScopes = prev;
  }
}

export function skipScope() {
  return nextScopeId++;
}

// Branches outside the mount belong to the render, even after their first
// caller disappears. Only creation or adoption of such a branch enables this.
let renderBranches: WeakMap<object, BranchScope[]> | undefined;

export function trackRenderBranch(branch: BranchScope) {
  const global = branch[AccessorProp.Global];
  const branches = (renderBranches ||= new WeakMap()).get(global);
  if (branches) branches.push(branch);
  else renderBranches.set(global, [branch]);
}

export function destroyRender(global: object) {
  renderBranches?.get(global)?.forEach(removeAndDestroyBranch);
}

export function destroyBranch(branch: BranchScope) {
  branch[AccessorProp.ParentBranch]?.[AccessorProp.BranchScopes]!.delete(
    branch,
  );
  destroyNestedScopes(branch);
}

export function destroyScope(scope: Scope) {
  if (scope[AccessorProp.Gen]) {
    destroyNestedScopes(scope);
    cleanupScope(scope);
  }
}

function destroyNestedScopes(scope: Scope) {
  scope[AccessorProp.Gen] = 0;
  scope[AccessorProp.BranchScopes]?.forEach(destroyNestedScopes);
  scope[AccessorProp.AbortScopes]?.forEach(cleanupScope);
}

function cleanupScope(scope: Scope) {
  if (subscriptionsEnabled) {
    scope[AccessorProp.Subscriptions]?.forEach(unsubscribe, scope);
  }

  if (abortsEnabled) {
    for (const id in scope[AccessorProp.AbortControllers]) {
      $signalReset(scope, id);
    }
  }
}

function unsubscribe(this: Scope, subscribers: Set<Scope>) {
  subscribers.delete(this);
}

export function removeAndDestroyBranch(branch: BranchScope) {
  destroyBranch(branch);
  removeChildNodes(
    branch[AccessorProp.StartNode],
    branch[AccessorProp.EndNode],
  );
}

// Inserts a detached branch: alone in the DocumentFragment it was cloned or
// parked in, or a single node with no parent.
export function insertBranchBefore(
  branch: BranchScope,
  parentNode: ParentNode,
  nextSibling: Node | null,
) {
  parentNode.insertBefore(
    branch[AccessorProp.StartNode].parentNode || branch[AccessorProp.StartNode],
    nextSibling,
  );
}

// Parks the range in a DocumentFragment, to insert at once. Its namespaceURI
// shim keeps the namespace for branches created while it is detached.
export function detachBranch(branch: BranchScope) {
  const fragment = new DocumentFragment() as DocumentFragment & {
    namespaceURI: string | null;
  };
  fragment.namespaceURI = (
    branch[AccessorProp.StartNode].parentNode as Element
  ).namespaceURI;
  insertChildNodes(
    fragment,
    null,
    branch[AccessorProp.StartNode],
    branch[AccessorProp.EndNode],
  );
}
