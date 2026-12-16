import { sharedCycle } from "../common/errors";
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
  Boundary,
  Chunk,
  withChunk,
  _existing_scope,
  _peek_scope_id,
  _resume_scoped,
  _scope,
  _scope_id,
  _subscribe,
  _scope_with_id,
  getScopeId,
  getState,
  type Channel,
  type ScopeInternals,
  withBranchId,
  writeScopePassive,
} from "./writer";

export interface Shared {
  id: string;
  scope: ScopeInternals;
  channel: Channel;
}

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
  if (MARKO_DEBUG && shared && !(AccessorProp.ReturnValue in shared.scope))
    throw sharedCycle(id);
  if (!shared) {
    // A caller may be discarded by a catch, still pending, or loaded
    // lazily. Its lifetime, context and effects do not own the shared body.
    if (state.embedded && accessor !== undefined) {
      $chunk.writeHTML(state.mark(ResumeSymbol.ReorderStart, ""));
    }
    const boundary = new Boundary(state);
    let root: Channel = state;
    if (state.embedded) {
      root = $chunk.channel;
      while (root.parent && root.parent !== state)
        root = root.parent as Channel;
    }
    const channel =
      $chunk.channel !== root
        ? {
            readyId: id,
            parent: root,
            resumes: "",
            writeScopes: {},
            flushScopes: false,
          }
        : root;
    const chunk = new Chunk(boundary, null, null, channel);
    const branchId = _peek_scope_id();
    const scope = _scope_with_id(branchId);
    shared = { id, scope, channel };
    state.shared.set(id, shared);
    try {
      withChunk(chunk, () => {
        if (accessor !== undefined) {
          chunk.writeHTML(
            "<t hidden " +
              state.commentPrefix +
              "s>" +
              state.mark(ResumeSymbol.BranchStart, ""),
          );
        }
        const value = withBranchId(branchId, content);
        if ($chunk !== chunk || boundary.count) {
          throw MARKO_DEBUG
            ? new Error("The `<shared>` body must render synchronously.")
            : new Error();
        }
        writeScopePassive(branchId, { [AccessorProp.ReturnValue]: value });
        if (accessor !== undefined) {
          chunk.writeHTML(
            state.mark(
              ResumeSymbol.BranchEnd,
              scopeId + " " + accessor + " " + branchId,
            ) + "</t>",
          );
          chunk.writeEffect(branchId, SHARED_DETACH_REGISTER_ID);
        }
        if (boundary.resumeWrites) {
          _scope(0, { [AccessorPrefix.SharedScopes + id]: scope });
        }
      });
    } catch (error) {
      state.shared.delete(id);
      boundary.abort(error);
      throw error;
    }
    chunk.deferOwnReady();
    const move = accessor !== undefined && !state.sharedChunk?.html;
    if (state.sharedChunk) state.sharedChunk.append(chunk);
    else state.sharedChunk = chunk;
    if (move) {
      state.sharedChunk.writeScript(
        SHARED_RUNTIME_CODE + '("' + state.commentPrefix + '")',
      );
    }
  }
  return shared;
}

export function _shared_return({ scope: shared }: Shared) {
  return shared[AccessorProp.ReturnValue];
}

// A caller's link to the scope, where a branch's is.
export function _shared_scope(
  scopeId: number,
  accessor: Accessor,
  { scope: shared }: Shared,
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
  { id: registryId, scope: shared, channel }: Shared,
) {
  const sharedId = getScopeId(shared)!;
  if (!shared[AccessorProp.SharedCallers]) {
    writeScopePassive(
      sharedId,
      {
        [AccessorProp.TagVariable]: _resume_scoped(
          {},
          SHARED_VAR_REGISTER_ID + registryId,
          sharedId,
        ),
        [AccessorProp.SharedCallers]: new Set(),
      },
      channel,
    );
  }
  _subscribe(
    shared[AccessorProp.SharedCallers] as Set<ScopeInternals>,
    writeScopePassive(scopeId, { [scopeOffsetAccessor]: _scope_id() }),
    registryId,
  );
}
