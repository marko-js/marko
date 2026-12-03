import { SHARED_VAR_REGISTER_ID } from "../common/meta";
import { type Accessor, AccessorPrefix, AccessorProp } from "../common/types";
import {
  $chunk,
  _existing_scope,
  _peek_scope_id,
  _resume_scoped,
  _scope,
  _scope_id,
  _subscribe,
  _scope_with_id,
  getScopeId,
  getState,
  type ScopeInternals,
  withBranchId,
  writeScopePassive,
} from "./writer";

// The scope a `<shared>` tag's callers share: the first call in a render
// renders the body, and every later one finds its scope.
export function _shared<T>(
  id: string,
  content: (input: T) => unknown,
  input?: T & { key?: unknown },
) {
  const state = getState();
  const key = input?.key;
  const sharedKey = key === undefined ? id : id + " " + key;
  let shared = (state.shared ||= new Map()).get(sharedKey);
  if (!shared) {
    const chunk = $chunk;
    const { resumeWrites } = chunk.boundary;
    const scopeId = _peek_scope_id();
    state.shared.set(sharedKey, (shared = _scope_with_id(scopeId)));
    // Its scopes resume under it, never under the caller that rendered it.
    writeScopePassive(scopeId, {
      [AccessorProp.ReturnValue]: withBranchId(scopeId, content, input as T),
    });
    // A caller the browser creates later finds a scope that resumed.
    if (state.bodyResumes(chunk, resumeWrites)) {
      _scope(0, { [AccessorPrefix.SharedScopes + sharedKey]: shared });
    }
  }
  return shared;
}

export function _shared_return(shared: ScopeInternals) {
  return shared[AccessorProp.ReturnValue];
}

export function _shared_scope(shared: ScopeInternals) {
  return _existing_scope(getScopeId(shared)!);
}

// Each caller joins the scope's callers, which its `<return>` notifies.
export function _shared_var(
  scopeId: number,
  scopeOffsetAccessor: Accessor,
  shared: ScopeInternals,
  registryId: string,
) {
  const sharedId = getScopeId(shared)!;
  if (!shared[AccessorProp.SharedCallers]) {
    writeScopePassive(sharedId, {
      [AccessorProp.TagVariable]: _resume_scoped(
        {},
        SHARED_VAR_REGISTER_ID + registryId,
        sharedId,
      ),
      [AccessorProp.SharedCallers]: new Set(),
    });
  }
  _subscribe(
    shared[AccessorProp.SharedCallers] as Set<ScopeInternals>,
    writeScopePassive(scopeId, { [scopeOffsetAccessor]: _scope_id() }),
    registryId,
  );
}
