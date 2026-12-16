import { concat, type OneMany, type Opt, toArray } from "../common/opt";
import * as Mark from "./constants/mark";
import {
  mergePortalMaps,
  mergePortals,
  type PortalWrites,
  mergePortalUndo,
  type PortalOps,
  portalRuntimePrefix,
  portalTargetExpr,
  quoteScriptString,
  serializePortalBodyUndo,
  serializePortalOps,
  serializePortalUndo,
} from "./portal";
import { toAccess } from "./serializer";
import {
  type Boundary,
  type Chunk,
  concatScripts,
  kInPlaceholder,
  type State,
  withBranchId,
  withContext,
} from "./writer";

export interface PendingTry {
  id: string;
  boundary: Boundary;
  remaining: number;
  undo: string;
  stateful: boolean;
  removable: boolean;
  scripts: string;
  phBodies?: Chunk[];
  bodyPortals?: Opt<Chunk>;
}

function hasPortalResumeOrAsync(portals: OneMany<Chunk>): boolean {
  for (const portalChunk of toArray(portals)) {
    if (!portalChunk.portalTarget || portalChunk.boundary.aborted) continue;
    if (portalChunk.boundary.withinCatch) return true;
    for (let cur: Chunk | null = portalChunk; cur; cur = cur.next) {
      if (
        cur.portalWalk ||
        cur.async ||
        cur.effects ||
        cur.scripts ||
        cur.deferredReady ||
        (cur.portals?.bodies && hasPortalResumeOrAsync(cur.portals.bodies))
      ) {
        return true;
      }
    }
  }
  return false;
}

export function takeFlushedPortals(
  before: PortalWrites | undefined,
  chunk: Chunk,
) {
  const writes = chunk.portals;
  if (writes?.ops) {
    for (
      let b: Boundary | undefined = chunk.boundary;
      b?.withinCatch;
      b = b.parent
    )
      // The pending try already owns its placeholder undo. Its body writes
      // have not committed yet and a rejection will discard them.
      if (!b.pendingTry)
        b.flushedPortals = mergePortalUndo(b.flushedPortals, writes.ops);
  }
  chunk.portals = undefined;
  return mergePortals(before, writes);
}

export function recordFlushedPortalBody(boundary: Boundary, id: string) {
  for (
    let b: Boundary | undefined = boundary;
    b && b.withinCatch;
    b = b.parent
  ) {
    (b.flushedPortalBodies ||= []).push(id);
  }
}

export function flushBoundaryPortalUndo(boundary: Boundary, catchChunk: Chunk) {
  const { state } = catchChunk.boundary;
  const pending = boundary.pendingTry;
  const runtimePrefix = portalRuntimePrefix(state);
  return concatScripts(
    serializePortalUndo(
      boundary.flushedPortals,
      runtimePrefix,
      pending?.stateful && catchChunk.portals ? pending.id : undefined,
    ),
    serializePortalBodyUndo(runtimePrefix, boundary.flushedPortalBodies),
  );
}

// Render the placeholder in isolation so only its contributions are
// dismissed when the corresponding reorder completes.
export function markPortalPlaceholder(
  chunk: Chunk,
  placeholder: NonNullable<Chunk["placeholder"]>,
) {
  const { body, placeholderBranchId } = placeholder;
  const { state } = chunk.boundary;
  const reorderId = body.reorderId!;
  const { effects } = chunk;
  const prevPortals = chunk.portals;
  chunk.portals = undefined;
  const pending: PendingTry = {
    id: reorderId,
    boundary: body.boundary,
    remaining: 1,
    undo: "",
    scripts: "",
    stateful: false,
    removable: placeholder.removable,
  };

  const end = chunk.render(() =>
    withContext(kInPlaceholder, placeholder, () =>
      withBranchId(placeholderBranchId, placeholder.render),
    ),
  );
  if (end !== chunk || chunk.boundary.aborted) return end;
  const writes = chunk.portals as PortalWrites | undefined;
  let placeholderUndoPortals = mergePortalUndo(undefined, writes?.ops);
  const placeholderBodies = writes?.bodies;
  chunk.portals = mergePortals(prevPortals, writes);
  let placeholderBodyIds: string[] | undefined;
  let trackedBodies: Chunk[] | undefined;
  if (placeholderBodies) {
    trackedBodies = [];
    const markPlaceholderBody = (portalChunk: Chunk) => {
      trackedBodies!.push(portalChunk);
      const pid = state.nextReorderId();
      portalChunk.html = state.mark(Mark.Placeholder, pid) + portalChunk.html;
      let tail = portalChunk;
      for (;;) {
        if (tail.portals) {
          placeholderUndoPortals = mergePortalUndo(
            placeholderUndoPortals,
            tail.portals.ops,
          );
        }
        if (tail.portals?.bodies) {
          for (const nested of toArray(tail.portals.bodies)) {
            markPlaceholderBody(nested);
          }
        }
        if (!tail.next) break;
        tail = tail.next;
      }
      tail.writeHTML(state.mark(Mark.PlaceholderEnd, pid));
      (placeholderBodyIds ||= []).push(pid);
    };
    for (const portalChunk of toArray(placeholderBodies)) {
      markPlaceholderBody(portalChunk);
    }
  }
  pending.stateful = chunk.effects !== effects;
  const runtimePrefix = portalRuntimePrefix(state);
  pending.undo = concatScripts(
    serializePortalUndo(placeholderUndoPortals, runtimePrefix),
    serializePortalBodyUndo(runtimePrefix, placeholderBodyIds),
  );
  pending.phBodies = trackedBodies;
  body.ownTry = body.boundary.pendingTry = pending;

  return end;
}

export function collectPortalBodies(chunk: Chunk, state: State) {
  const bodies = concat(state.heldPortalBodies, chunk.portals?.bodies);
  if (!bodies) return;
  if (chunk.async) {
    state.heldPortalBodies = bodies;
    return;
  }
  state.heldPortalBodies = undefined;
  if (!state.writeReorders && !hasPortalResumeOrAsync(bodies))
    return toArray(bodies);
  for (const portal of toArray(bodies)) {
    if (portal.portalTarget && !portal.boundary.aborted) {
      portal.reorderId = state.nextReorderId();
      state.reorder(portal);
    }
  }
}

// Resolve each selector before the first mutation. Block-local names
// cannot collide with runtime ids and do not count toward a parameter limit.
export class PortalTargets {
  seeds = "";
  locals = "";
  selectors?: Map<string, string>;

  target(selector: string) {
    if (selector === "body" || selector === "html" || selector === "head")
      return portalTargetExpr(selector);
    const selectors = (this.selectors ||= new Map());
    let name = selectors.get(selector);
    if (!name) {
      name = "$" + selectors.size;
      selectors.set(selector, name);
      this.locals +=
        (this.locals && ",") + name + "=" + portalTargetExpr(selector);
    }
    return name;
  }

  seed(chunk: Chunk, state: State) {
    const target = chunk.portalTarget!;
    const expr =
      (chunk.portalGuard
        ? cancelFlag(state, chunk.portalGuard) + '?document.createElement("t"):'
        : "") + this.target(target);
    this.seeds += `m(${expr},${quoteScriptString(chunk.reorderId!)},${chunk.reorderBranch || '""'}${MARKO_DEBUG ? "," + quoteScriptString(target) : ""});`;
  }

  flush(state: State, ops?: Map<string, PortalOps>, moves = "") {
    if (this.seeds) {
      const check = MARKO_DEBUG
        ? 'if(!t)throw new Error("The \u0060<portal>\u0060 target "+JSON.stringify(k)+" did not match any element in the document.");'
        : "";
      moves = `((s=document.currentScript,p=s,d=${portalRuntimePrefix(state)},m=(t,i,r${MARKO_DEBUG ? ",k" : ""},o)=>{${check}t["0p"]=1;d.l[i]=t.insertBefore(new Text(),t===s.parentNode?p:null);d.p[i]=o={i:1,r,c:_=>--o.i}})=>{for(;p.previousSibling?.hasAttribute?.(${quoteScriptString(state.commentPrefix)});)p=p.previousSibling;${this.seeds}})()`;
    }
    if (ops)
      moves = concatScripts(
        moves,
        serializePortalOps(ops, state, this.selectors),
      );
    return this.locals ? `{let ${this.locals};${moves}}` : moves;
  }
}

function cancelFlag(state: State, id: string) {
  return portalRuntimePrefix(state) + ".p" + toAccess(id) + ".a";
}

export function flushPortalReorder(
  state: State,
  reorderedChunk: Chunk,
  reorderId: string,
  async: boolean,
  writes: PortalWrites | undefined,
) {
  const runtimePrefix = portalRuntimePrefix(state);
  const { ownTry } = reorderedChunk;
  let collectedPortalBodies = writes?.bodies;
  let portalScripts = writes
    ? concatScripts(
        writes.undo,
        writes.ops
          ? serializePortalOps(writes.ops, state, undefined, async)
          : "",
      )
    : "";
  // The walker commits a placeholder's reorders together. Hold external
  // writes on that same try until its last hole is ready.
  if (ownTry) {
    portalScripts = concatScripts(ownTry.scripts, portalScripts);
    collectedPortalBodies = concat(ownTry.bodyPortals, collectedPortalBodies);
    if (--ownTry.remaining) {
      ownTry.scripts = portalScripts;
      ownTry.bodyPortals = collectedPortalBodies;
      return;
    }
    if (ownTry.phBodies) for (const b of ownTry.phBodies) b.portalTarget = "";
    ownTry.boundary.pendingTry = undefined;
    if (ownTry.boundary.aborted) {
      portalScripts = "";
      collectedPortalBodies = undefined;
    }
    if (ownTry.stateful && (portalScripts || collectedPortalBodies)) {
      portalScripts = concatScripts(
        serializePortalUndo(undefined, runtimePrefix, ownTry.id),
        portalScripts,
      );
    }
    portalScripts = concatScripts(ownTry.undo, portalScripts);
  }
  if (!portalScripts && !collectedPortalBodies) return;

  // Detached nested content is still live until its enclosing try settles.
  // That try owns both visibility and cancellation.
  for (let b: Boundary | undefined = reorderedChunk.boundary; b; b = b.parent) {
    const parent = b.pendingTry;
    if (parent) {
      parent.scripts = concatScripts(parent.scripts, portalScripts);
      parent.bodyPortals = concat(parent.bodyPortals, collectedPortalBodies);
      return;
    }
  }

  let scripts = "";
  const guard =
    ownTry?.removable && !ownTry.boundary.aborted && reorderId !== ownTry.id
      ? ownTry.id
      : reorderedChunk.portalGuard;
  if (guard) {
    const cancelled = cancelFlag(state, guard);
    // Check once, before the walker replaces the marker. Nested portals
    // inherit the result even when they stream in a subsequent flush.
    if (!reorderedChunk.portalTarget)
      scripts = `${cancelled}=!${runtimePrefix}.l${toAccess(guard)}.isConnected`;
    if (portalScripts) portalScripts = `if(!${cancelled}){${portalScripts}}`;
  }
  if (collectedPortalBodies) {
    for (const body of toArray(collectedPortalBodies)) {
      if (guard) body.portalGuard = guard;
      if (!async && body.portalTarget && !body.boundary.aborted) {
        body.reorderId = state.nextReorderId();
        state.writeReorders!.push(body);
      }
    }
    if (async)
      state.heldPortalBodies = concat(
        state.heldPortalBodies,
        collectedPortalBodies,
      );
  }
  return { scripts, portalScripts };
}

export function writeStaticPortals(
  state: State,
  staticPortals: Chunk[],
  bindings: PortalTargets,
) {
  let html = "",
    scripts = "";
  let staticPortalsOps: Map<string, PortalOps> | undefined;
  const targets: string[] = [];
  for (let i = 0; i < staticPortals.length; i++) {
    const portalChunk = staticPortals[i];
    if (!portalChunk.portalTarget || portalChunk.boundary.aborted) continue;
    let bodyHTML = "";
    for (let cur: Chunk | null = portalChunk; cur; cur = cur.next) {
      bodyHTML += cur.html;
      if (cur.portals?.ops)
        staticPortalsOps = mergePortalMaps(staticPortalsOps, cur.portals.ops);
      if (cur.portals?.bodies)
        for (const nested of toArray(cur.portals.bodies))
          staticPortals.push(nested);
    }
    if (targets[targets.length - 1] !== portalChunk.portalTarget) {
      html += targets.length ? "</t><t hidden>" : "<t hidden>";
      targets.push(portalChunk.portalTarget);
    }
    html += bodyHTML;
  }
  if (staticPortalsOps) {
    scripts = concatScripts(
      scripts,
      serializePortalOps(staticPortalsOps, state),
    );
  }
  const count = targets.length;
  if (count) html += "</t>";
  // Consecutive bodies can share a very large wrapper. Moving one node
  // at a time avoids the engine's call argument limit on childNodes.
  const move =
    (state.needsWalkerRuntime ? 't["0p"]=1;' : "") +
    "for(;p.firstChild;)t.insertBefore(p.firstChild,t===s.parentNode?p:null);p.remove()";
  if (count === 1) {
    const target = targets[0];
    const check = MARKO_DEBUG
      ? `if(!t)throw new Error(${quoteScriptString(`The \`<portal>\` target ${JSON.stringify(target)} did not match any element in the document.`)});`
      : "";
    scripts = concatScripts(
      scripts,
      `((s=document.currentScript,p=s.previousSibling,t=${bindings.target(target)})=>{${check}${move}})()`,
    );
  } else if (count) {
    let calls = "";
    for (const target of targets) {
      calls += MARKO_DEBUG
        ? `m(${bindings.target(target)},${quoteScriptString(target)});`
        : `m(${bindings.target(target)});`;
    }
    const check = MARKO_DEBUG
      ? `if(!t)throw new Error("The \`<portal>\` target "+JSON.stringify(k)+" did not match any element in the document.");`
      : "";
    scripts = concatScripts(
      scripts,
      `((s=document.currentScript,p=s,i=${count},m=(t${MARKO_DEBUG ? ",k" : ""},q=p.nextSibling)=>{${check}${move};p=q})=>{for(;i--;)p=p.previousSibling;${calls}})()`,
    );
  }
  return { html, scripts };
}
