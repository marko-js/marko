import { concat, type Opt, toArray } from "../common/opt";
import * as Mark from "./constants/mark";
import {
  mergePortalMaps,
  mergePortalUndo,
  type PortalOps,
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
  i: number;
  stateful: boolean;
  removable: boolean;
  hasDeferredOps?: boolean;
  phBodies?: Chunk[];
  bodyPortals?: Opt<Chunk>;
  branchId: number;
  dyn: boolean;
  hasWrites?: boolean;
}

export function appendOptToArray(arr: Chunk[] | null, opt: Opt<Chunk>) {
  arr ||= [];
  if (Array.isArray(opt)) {
    for (let i = 0; i < opt.length; i++) arr.push(opt[i]);
  } else if (opt) {
    arr.push(opt);
  }
  return arr;
}

function hasPortalResumeOrAsync(portals: Opt<Chunk>): boolean {
  for (const portalChunk of toArray(portals)) {
    if (
      !portalChunk ||
      !portalChunk.portalTarget ||
      portalChunk.boundary.aborted
    )
      continue;
    if (portalChunk.boundary.withinCatch) return true;
    for (let cur: Chunk | null = portalChunk; cur; cur = cur.next) {
      if (
        cur.portalWalk ||
        cur.async ||
        cur.effects ||
        cur.scripts ||
        cur.deferredReady ||
        (cur.portalBodies && hasPortalResumeOrAsync(cur.portalBodies))
      ) {
        return true;
      }
    }
  }
  return false;
}

export function recordFlushedPortals(
  boundary: Boundary,
  portals: Map<string, PortalOps>,
) {
  for (
    let b: Boundary | undefined = boundary;
    b && b.withinCatch;
    b = b.parent
  ) {
    b.flushedPortals = mergePortalUndo(b.flushedPortals, portals);
  }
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

export function flushBoundaryPortalUndo(boundary: Boundary, state: State) {
  const attrUndo = boundary.flushedPortals
    ? serializePortalUndo(boundary.flushedPortals, state.runtimePrefix)
    : "";
  const bodyUndo = boundary.flushedPortalBodies
    ? serializePortalBodyUndo(state.runtimePrefix, boundary.flushedPortalBodies)
    : "";
  return concatScripts(attrUndo, bodyUndo);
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
  const prevPortalBodies = chunk.portalBodies;
  chunk.portals = undefined;
  chunk.portalBodies = null;
  const pending: PendingTry = {
    id: reorderId,
    boundary: body.boundary,
    i: 1,
    stateful: false,
    branchId: placeholderBranchId,
    dyn: false,
    removable: placeholder.removable,
  };

  const end = chunk.render(() =>
    withContext(kInPlaceholder, pending, () =>
      withBranchId(placeholderBranchId, placeholder.render),
    ),
  );
  if (end !== chunk || chunk.boundary.aborted) return end;
  let placeholderUndoPortals = mergePortalUndo(undefined, chunk.portals);
  chunk.portals = mergePortalMaps(prevPortals, chunk.portals);
  const placeholderBodies = chunk.portalBodies;
  chunk.portalBodies = concat(prevPortalBodies, placeholderBodies);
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
            tail.portals,
          );
        }
        if (tail.portalBodies) {
          for (const nested of toArray(tail.portalBodies)) {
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
  if (pending.dyn || placeholderUndoPortals || placeholderBodyIds) {
    body.portalUndo = concatScripts(
      body.portalUndo,
      concatScripts(
        serializePortalUndo(
          placeholderUndoPortals,
          state.runtimePrefix,
          pending.dyn ? reorderId : undefined,
        ),
        placeholderBodyIds
          ? serializePortalBodyUndo(state.runtimePrefix, placeholderBodyIds)
          : "",
      ),
    );
  }
  pending.stateful = chunk.effects !== effects;
  pending.phBodies = trackedBodies;
  body.ownTry = body.boundary.pendingTry = pending;

  return end;
}

export function collectPortalBodies(chunk: Chunk, state: State) {
  if (!chunk.portalBodies && !state.heldPortalBodies) return;
  const bodies = concat(state.heldPortalBodies, chunk.portalBodies)!;
  chunk.portalBodies = undefined;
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

  seed(chunk: Chunk) {
    const target = chunk.portalTarget!;
    const expr =
      (chunk.portalGuard
        ? chunk.portalGuard + '?document.createElement("t"):'
        : "") + this.target(target);
    this.seeds += `m(${expr},${quoteScriptString(chunk.reorderId!)},${chunk.reorderBranch || '""'}${MARKO_DEBUG ? "," + quoteScriptString(target) : ""});`;
  }

  flush(state: State, ops?: Map<string, PortalOps>, moves = "") {
    if (this.seeds) {
      const check = MARKO_DEBUG
        ? 'if(!t)throw new Error("The \u0060<portal>\u0060 target "+JSON.stringify(k)+" did not match any element in the document.");'
        : "";
      moves = `((s=document.currentScript,p=s,d=${state.runtimePrefix},m=(t,i,r${MARKO_DEBUG ? ",k" : ""},o)=>{${check}d.l[i]=t.insertBefore(new Text(),t===s.parentNode?p:null);d.p[i]=o={i:1,r,c:_=>--o.i}})=>{for(;p.previousSibling?.hasAttribute?.(${quoteScriptString(state.commentPrefix)});)p=p.previousSibling;${this.seeds}})()`;
    }
    if (ops)
      moves = concatScripts(
        moves,
        serializePortalOps(ops, state, this.selectors),
      );
    return this.locals ? `{let ${this.locals};${moves}}` : moves;
  }
}

export function flushPortalReorder(
  state: State,
  reorderedChunk: Chunk,
  reorderId: string,
  async: boolean,
  reorderPortals: Map<string, PortalOps> | undefined,
  reorderPortalUndo: string,
  collectedPortalBodies: Opt<Chunk>,
) {
  const { runtimePrefix } = state;
  const { ownTry, portalTarget, phBranchId } = reorderedChunk;
  let hasNestedPortalBodies = false;
  let scripts = "";
  const ownDone = ownTry ? !--ownTry.i : true;
  if (ownTry) {
    if (reorderPortals || collectedPortalBodies) ownTry.hasWrites = true;
    if (ownDone) {
      if (ownTry.phBodies) for (const b of ownTry.phBodies) b.portalTarget = "";
      collectedPortalBodies = concat(ownTry.bodyPortals, collectedPortalBodies);
      ownTry.bodyPortals = undefined;
    }
  }
  if (
    !reorderPortals &&
    !reorderPortalUndo &&
    !collectedPortalBodies &&
    !ownTry?.hasWrites
  )
    return;
  let enclosingTries: PendingTry[] | undefined;
  for (let b: Boundary | undefined = reorderedChunk.boundary; b; b = b.parent) {
    if (b.pendingTry && b.pendingTry !== ownTry && b.pendingTry.i > 0) {
      (enclosingTries ||= []).push(b.pendingTry);
    }
  }

  // A removed branch parks its local markers off-document. Read the
  // destination before the walker replaces it, and park external ranges
  // with it if the owner disappeared while the response was in flight.
  let cancelled = "";
  if (ownTry?.removable) {
    const key = toAccess(ownTry.id);
    cancelled = runtimePrefix + ".p" + key + ".a";
    if (ownDone && reorderId !== ownTry.id) {
      scripts = concatScripts(
        scripts,
        `${cancelled}=!${runtimePrefix}.l${key}.isConnected`,
      );
    }
  }
  if (collectedPortalBodies) {
    const pending = (!ownDone && ownTry) || enclosingTries?.[0];
    if (pending) {
      pending.bodyPortals = concat(pending.bodyPortals, collectedPortalBodies);
    } else if (async) {
      state.heldPortalBodies = concat(
        state.heldPortalBodies,
        collectedPortalBodies,
      );
    } else {
      for (const nestedPortal of toArray(collectedPortalBodies)) {
        if (nestedPortal.portalTarget && !nestedPortal.boundary.aborted) {
          hasNestedPortalBodies = true;
          if (cancelled) nestedPortal.portalGuard = cancelled;
          nestedPortal.reorderId = state.nextReorderId();
          state.writeReorders!.push(nestedPortal);
        }
      }
    }
  }

  let portalScripts = reorderPortals
    ? serializePortalOps(reorderPortals, state)
    : "";
  if (portalScripts && cancelled)
    portalScripts = `if(!${cancelled}){${portalScripts}}`;
  if (reorderPortalUndo) {
    portalScripts = concatScripts(reorderPortalUndo, portalScripts);
  }
  if (!portalTarget && (reorderPortals || hasNestedPortalBodies)) {
    let dismissScripts = "";
    const addDismiss = (id: string) => {
      dismissScripts = concatScripts(
        dismissScripts,
        serializePortalUndo(undefined, runtimePrefix, id),
      );
    };
    if (enclosingTries)
      for (const t of enclosingTries) {
        if (t.stateful) addDismiss(t.id);
      }
    if (ownTry?.stateful) {
      addDismiss(ownTry.id);
    } else if (phBranchId) {
      addDismiss(phBranchId + "");
    }
    if (dismissScripts) {
      portalScripts = concatScripts(dismissScripts, portalScripts);
    }
  }
  if (portalScripts && enclosingTries) {
    for (let k = enclosingTries.length; k--;) {
      const t = enclosingTries[k];
      t.hasDeferredOps = true;
      const acc = toAccess(t.id);
      portalScripts = `((p=${runtimePrefix}.p${acc},c,f=_=>{${portalScripts}})=>p?.i?(c=p.c,p.c=_=>c()||(p.a?0:f())):p?.a||f())()`;
    }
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
      if (cur.portals) {
        staticPortalsOps = mergePortalMaps(staticPortalsOps, cur.portals);
        cur.portals = undefined;
      }
      if (cur.portalBodies) {
        for (const nested of toArray(cur.portalBodies)) {
          staticPortals.push(nested);
        }
        cur.portalBodies = null;
      }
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
