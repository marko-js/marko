import { sharedCycle } from "../common/errors";
import { decodeAccessor } from "../common/helpers";
import { SHARED_VAR_REGISTER_ID } from "../common/meta";
import {
  AccessorPrefix,
  AccessorProp,
  type BranchScope,
  ClosureScopesProp,
  type EncodedAccessor,
  ReservedId,
  type Scope,
} from "../common/types";
import { queueAsyncRender } from "./queue";
import { trackRenderBranch } from "./render-branches";
import { _content, createBranch, setupBranch, type SetupFn } from "./renderer";
import { _resumed, _shared_ready } from "./resume";
import { destroyBranch, insertBranchBefore, skipScope } from "./scope";
import {
  type ClosureScopes,
  type Signal,
  subscribeToScopeSet,
} from "./signals";
import { getDebugKey } from "./walker";

// The scope a `<shared>` tag's callers share, kept with the render's `$global`:
// the first caller creates it and every later one finds it there.
export function _shared(
  nodeAccessor: EncodedAccessor,
  id: string,
  getTagVar?: (() => Signal<unknown>) | 0,
  template?: string | 0,
  walks?: string | 0,
  setup?: SetupFn | 0,
) {
  const renderer = _content("", template, walks, setup)();
  const scopeOffsetAccessor = MARKO_DEBUG
    ? getDebugKey(
        +(nodeAccessor as string).slice(
          (nodeAccessor as string).lastIndexOf("/") + 1,
        ) + ReservedId.ScopeOffset,
        "#scopeOffset",
      )
    : decodeAccessor((nodeAccessor as number) + ReservedId.ScopeOffset);
  if (!MARKO_DEBUG) nodeAccessor = decodeAccessor(nodeAccessor as number);
  const sharedAccessor = AccessorPrefix.BranchScopes + nodeAccessor;
  const sharedKey = AccessorPrefix.SharedScopes + id;

  // Runs once per caller, in its setup.
  return (scope: Scope) => {
    const $global = scope[AccessorProp.Global];
    let shared = $global[sharedKey] as BranchScope | undefined;
    if (MARKO_DEBUG && shared === null) throw sharedCycle(id);
    if (!shared) {
      shared = createBranch($global, renderer, undefined, document.body);
      $global[sharedKey] = MARKO_DEBUG ? null : shared;
      try {
        setupBranch(renderer, shared);
      } catch (error) {
        $global[sharedKey] = undefined;
        destroyBranch(shared);
        throw error;
      }
      if (MARKO_DEBUG) $global[sharedKey] = shared;
      trackRenderBranch(shared);
      // Its markup renders once, at the start of `<body>`.
      if (template) {
        insertBranchBefore(shared, document.body, document.body.firstChild);
      }
    }
    scope[sharedAccessor] = shared;
    if (getTagVar) {
      const tagVar = getTagVar();
      bindCallers(shared, tagVar);
      // Its renders wait for the shared scope's, as for a child's.
      scope[scopeOffsetAccessor] = skipScope();
      subscribeToScopeSet(shared, AccessorProp.SharedCallers, scope);
      tagVar(scope, shared[AccessorProp.ReturnValue]);
    }
  };
}

// Registers a `<shared>` tag variable for the scopes and callers that resume.
export function _shared_var_resume<T extends Signal<unknown>>(
  id: string,
  tagVar: T,
  nodeAccessor: EncodedAccessor,
): T {
  _shared_ready(id);
  if (!MARKO_DEBUG) nodeAccessor = decodeAccessor(nodeAccessor as number);
  const sharedAccessor = AccessorPrefix.BranchScopes + nodeAccessor;
  _resumed[SHARED_VAR_REGISTER_ID + id] = (shared: Scope) =>
    bindCallers(shared, tagVar);
  // A caller that resumes after its scope's first joins then, and renders what
  // changed since the server did.
  _resumed[id] = (scope: Scope) => {
    const shared = scope[sharedAccessor];
    bindCallers(shared, tagVar);
    subscribeToScopeSet(shared, AccessorProp.SharedCallers, scope);
    if (shared[AccessorProp.SharedCallers][ClosureScopesProp.Changed]) {
      queueAsyncRender(scope, tagVar, shared[AccessorProp.ReturnValue]);
    }
  };
  return tagVar;
}

// The scope's `<return>` reaches every caller, and is kept for later ones.
function bindCallers(shared: Scope, tagVar: Signal<unknown>) {
  return (shared[AccessorProp.TagVariable] ||= (value: unknown) => {
    const callers = (shared[AccessorProp.SharedCallers] ||=
      new Set()) as ClosureScopes;
    shared[AccessorProp.ReturnValue] = value;
    callers[ClosureScopesProp.Changed] = 1;
    for (const scope of callers) {
      // A caller that resumed stays in the set once its branch is destroyed.
      if (scope[AccessorProp.ClosestBranch]?.[AccessorProp.Gen] !== 0) {
        tagVar(scope, value);
      }
    }
  });
}
