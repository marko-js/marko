import { decodeAccessor } from "../common/helpers";
import {
  AccessorPrefix,
  AccessorProp,
  type BranchScope,
  type EncodedAccessor,
  ReservedId,
  type Scope,
} from "../common/types";
import { _content, createBranch, setupBranch, type SetupFn } from "./renderer";
import { _resumed } from "./resume";
import { skipScope } from "./scope";
import { type Signal, subscribeToScopeSet } from "./signals";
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
  params?: Signal<unknown> | 0,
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

  return (scope: Scope, getInput?: () => { key?: unknown }) => {
    // Its attributes are read once, as the scope is created.
    if (!scope[nodeAccessor]) {
      const $global = scope[AccessorProp.Global];
      const input = getInput?.();
      const sharedKey =
        AccessorPrefix.SharedScopes +
        (input?.key === undefined ? id : id + " " + input.key);
      let shared = $global[sharedKey] as BranchScope | undefined;
      if (!shared) {
        $global[sharedKey] = shared = createBranch(
          $global,
          renderer,
          undefined,
          document.body,
        );
        if (getTagVar) bindCallers(shared, getTagVar());
        setupBranch(renderer, shared);
        if (params) params(shared, input);
      }
      scope[nodeAccessor] = shared;
      if (getTagVar) {
        bindCallers(shared, getTagVar());
        // Its renders wait for the shared scope's, as for a child's.
        scope[scopeOffsetAccessor] = skipScope();
        subscribeToScopeSet(shared, AccessorProp.SharedCallers, scope);
        getTagVar()(scope, shared[AccessorProp.ReturnValue]);
      }
    }
  };
}

// Registers a `<shared>` tag variable whose scope resumes with callers.
export function _shared_var_resume<T extends Signal<unknown>>(
  id: string,
  tagVar: T,
): T {
  _resumed[id] = (shared: Scope) => bindCallers(shared, tagVar);
  return tagVar;
}

// The scope's `<return>` reaches every caller, and is kept for later ones.
function bindCallers(shared: Scope, tagVar: Signal<unknown>) {
  return (shared[AccessorProp.TagVariable] ||= (value: unknown) => {
    shared[AccessorProp.ReturnValue] = value;
    for (const scope of (shared[AccessorProp.SharedCallers] ||=
      new Set()) as Set<Scope>) {
      if (scope[AccessorProp.Gen]) tagVar(scope, value);
    }
  });
}
