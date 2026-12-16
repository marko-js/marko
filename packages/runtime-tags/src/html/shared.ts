import {
  SHARED_DETACH_REGISTER_ID,
  SHARED_VAR_REGISTER_ID,
} from "../common/meta";
import {
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  ResumeSymbol,
} from "../common/types";
import { SHARED_RUNTIME_CODE } from "./inlined-runtimes.debug";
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
// renders the body, and every later one finds its scope. A body with markup
// passes the calling scope and node, which its branch resumes at.
export function _shared(
  id: string,
  content: () => unknown,
  scopeId?: number,
  accessor?: Accessor,
) {
  const state = getState();
  let shared = (state.shared ||= new Map()).get(id);
  if (!shared) {
    const chunk = $chunk;
    const { resumeWrites } = chunk.boundary;
    const branchId = _peek_scope_id();
    state.shared.set(id, (shared = _scope_with_id(branchId)));
    if (accessor !== undefined) {
      // Leave the embedded render's first visit in place when the body moves.
      if (state.embedded && !state.sharedMove) {
        chunk.writeHTML(state.mark(ResumeSymbol.ReorderStart, ""));
      }
      chunk.writeHTML(
        "<t hidden " +
          state.commentPrefix +
          "s>" +
          state.mark(ResumeSymbol.BranchStart, ""),
      );
    }
    // Its scopes resume under it, never under the caller that rendered it.
    writeScopePassive(branchId, {
      [AccessorProp.ReturnValue]: withBranchId(branchId, content),
    });
    if (accessor !== undefined) {
      $chunk.writeHTML(
        state.mark(
          ResumeSymbol.BranchEnd,
          scopeId + " " + accessor + " " + branchId,
        ) + "</t>",
      );
      // Its markup moves to the start of `<body>` once the walk has read it;
      // one call moves all that a chunk wrote.
      if (state.sharedMove !== $chunk) {
        (state.sharedMove = $chunk).writeScript(
          SHARED_RUNTIME_CODE + '("' + state.commentPrefix + '")',
        );
      }
      $chunk.writeEffect(branchId, SHARED_DETACH_REGISTER_ID);
    }
    // A caller the browser creates later finds a scope that resumed.
    if (state.bodyResumes(chunk, resumeWrites)) {
      _scope(0, { [AccessorPrefix.SharedScopes + id]: shared });
    }
  }
  return shared;
}

export function _shared_return(shared: ScopeInternals) {
  return shared[AccessorProp.ReturnValue];
}

// A caller's link to the scope, where a branch's is.
export function _shared_scope(
  scopeId: number,
  accessor: Accessor,
  shared: ScopeInternals,
) {
  _scope(scopeId, {
    [AccessorPrefix.BranchScopes + accessor]: _existing_scope(
      getScopeId(shared)!,
    ),
  });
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
