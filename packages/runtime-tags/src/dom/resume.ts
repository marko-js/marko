import { assertValidId } from "../common/errors";
import {
  branchesEnabled,
  decodeAccessor,
  dynamicHtmlEnabled,
} from "../common/helpers";
import {
  DEFAULT_RUNTIME_ID,
  ROOT_SCOPE_ID,
  DYNAMIC_TAG_VAR_REGISTER_ID,
} from "../common/meta";
import { forEach, type Opt, push } from "../common/opt";
import {
  AccessorPrefix,
  AccessorProp,
  type AwaitCounter,
  type BranchScope,
  type EncodedAccessor,
  NodeType,
  ResumeSymbol,
  RenderDataProp,
  type Scope,
} from "../common/types";
import type { FlushDone } from "./patches/apply";
import { catchEnabled, runEffects } from "./queue";
import { setParentBranch } from "./renderer";
import { destroyScope } from "./scope";
import { _debug_el_read, type Signal } from "./signals";
import { getDebugKey } from "./walker";

type ResumeFn = (ctx: SerializeContext) => 0 | (Scope | number)[];
// `n` counts the payloads a stream has run, the position a wait names.
type ResumeData = (string | Record<string, number> | ResumeFn)[] & {
  n?: number;
};
export interface SerializeContext {
  (data: number | (Scope | number)[], registryId?: string): unknown;
  _: Record<string, unknown>;
}
export interface Renders {
  [renderId: string]: RenderData;
}
export interface RenderData {
  // Debug only. Two inline registrations can precede the entry.
  previous?: RenderData;
  // RuntimeID + ResumeID
  i: string;
  // Marked nodes to visit
  v: Comment[];
  // Resumes
  r?: ResumeData;
  // A walk with more chunks to come leaves the resume callback installed.
  w?: 0 | ((final?: 1) => void);
  // Deserialize scopes and run scripts ("m" for marko)
  m?: (() => void) | null;
  // Ready stream resumes keyed by ready id.
  b?: Record<string, ResumeData>;
  // An embedded render has its own entry and lifetime.
  e?: Record<string, ResumeData>;
  /* --- Used by inline runtime --- */

  // Walked node lookup
  l?: unknown;
  // Reorder-runtime
  x?: unknown;
  // Reordered scripts
  j?: unknown;
  // Await counter lookup
  p?: Record<string | number, AwaitCounter> | null;
  // Patches start at the live root after the document drops its scope lookup.
  [RenderDataProp.PatchRoot]?: Scope;
  // The server build a patch page's document named (`setPatchBuild`).
  [RenderDataProp.PatchBuild]?: string;
  // The server's account of what this render holds: the opaque token its
  // last patch response ended with, sent with the next request.
  [RenderDataProp.HeldShells]?: string;
  // Its last patch response, which the next one stops: what it left waiting
  // never applies once it stopped.
  [RenderDataProp.PatchResponse]?: PatchResponse;
  // Shared by the functions the document revived and those the latest patch bound.
  [RenderDataProp.Globals]?: [
    document: Record<string, unknown>,
    current: Record<string, unknown>,
  ];
}
// A patch response's token, which its change marks hold: it holds the response's
// stop until it stops, which empties every slot.
export type PatchResponse = [
  stop?: () => void,
  // The form a submit sent, until it resets.
  form?: HTMLFormElement | 0,
  // What holds that reset: unset until the main stream's content applies, the
  // pending `<await>` body holding the form, or `0` once the form's content applied.
  held?: BranchScope | 0,
  // Its waiting flushes (`patches/ready`), each its ready ids and text, in order,
  // then the apply and the done they run by.
  waiting?: [readyIds: string[], flush: string][],
  apply?: (flush: string, done: FlushDone) => void,
  done?: FlushDone,
];
type RegisteredFn<S extends Scope = Scope> = (scope: S) => void;
type Embed = [
  renderId: string,
  render: RenderData,
  scopes: Record<string | number, Scope>,
];
type Resolve = (value?: unknown) => void;

export const _resumed: Record<string, unknown> = {};
// Written only by the bind features that compare a function's identity: resume
// records what it revives per owner, for a plain-id bind to resolve through.
export let boundFnRevive:
  | undefined
  | ((registryId: string, owner: Scope) => unknown);
export function installBoundFnRevive(
  revive: NonNullable<typeof boundFnRevive>,
) {
  boundFnRevive = revive;
}
export let curRenders: Renders & { $: (renderId: string) => () => void };
let embedRenders: undefined | Map<Text, Embed>;
// Each ready id's load entry ran (1, tested by identity), or the load triggers waiting on it.
// Only lazy entries and embeds need this registry.
export const readyIds: Record<string, 1 | Resolve[]> = {};
let patchReady: undefined | (() => void);
let patchReadyFailed: undefined | ((readyId: string) => void);
let lazyEnabled: undefined | 1;

// Rescans every render's ready channels: there is one per lazy module and a
// page loads few, so an index would cost more than the scan.
export function ready(readyId: string) {
  // A load entry runs once, so its id is not ready yet.
  (readyIds[readyId] as Resolve[] | undefined)?.forEach((resolve) => resolve());
  readyIds[readyId] = 1;
  for (const id in curRenders) curRenders[id].m?.();
  patchReady?.();
}

export function installReady(
  onReady: () => void,
  onFail: (readyId: string) => void,
) {
  patchReady = onReady;
  patchReadyFailed = onFail;
}

// A lazy module that never arrives leaves its channel's resume data pending; its load
// entry, which runs once, reports it in debug builds, and to a patch page's waiting flushes.
export function readyFailed(readyId: string) {
  if (MARKO_DEBUG) {
    console.error(
      `The lazy module for "${readyId}" failed to load; its server-rendered content cannot become interactive.`,
    );
  }
  patchReadyFailed?.(readyId);
}

export function withLazy() {
  lazyEnabled = 1;
}

// The page may need the map before the embed entry runs. The unused parameter
// prevents inlining so pages without embeds can drop the map entirely.
export const initEmbedded = /* @__PURE__ */ ((_?: never) => {
  embedRenders = new Map();
  return (readyId: string, runtimeId?: string) => {
    ready(readyId);
    init(runtimeId, 1);
  };
})();

let patchRoot: undefined | 1;
export function withPatchRoot() {
  patchRoot = 1;
  return init;
}

// Server-rendered content stays inert until this consumes its resume data; the
// page entry a bundler integration builds calls it, and a custom one must too.
export function init(runtimeId = DEFAULT_RUNTIME_ID, embed?: 1) {
  if (MARKO_DEBUG) assertValidId("runtimeId", runtimeId);
  // The empty id is reserved for the page. Compat can call init again.
  if (embedRenders && !embed && !readyIds[""]) ready("");
  if (curRenders) {
    if (MARKO_DEBUG) {
      if (curRenders !== (self as any)[runtimeId]) {
        throw new Error(
          `Marko initialized multiple times with different $global.runtimeId's.`,
        );
      }
    }

    return;
  }

  curRenders = (self as any)[runtimeId] ||= {};
  // Snapshot the server renders before installing the hook for later ones.
  // Render ids cannot contain $, so it is reserved for the entry hook.
  const ids = Object.keys(curRenders);
  curRenders.$ = initRender;
  for (const renderId of ids) {
    initRender(renderId)();
  }

  function initRender(renderId: string) {
    const render = curRenders[renderId];
    if (MARKO_DEBUG) {
      if (render.previous && render.previous.m !== null) {
        curRenders[renderId] = render.previous;
        throw new Error(
          `Duplicate $global.renderId "${renderId}" for $global.runtimeId "${runtimeId}". Give each render on the page a unique ID.`,
        );
      }
      render.previous = undefined;
      for (const otherId of Object.keys(curRenders)) {
        // Only compare against renders already initialized by this entry.
        if (
          "m" in curRenders[otherId] &&
          (otherId.startsWith(renderId) || renderId.startsWith(otherId))
        ) {
          console.error(
            `Overlapping $global.renderId values "${otherId}" and "${renderId}" for $global.runtimeId "${runtimeId}". To keep resume comments separate, make sure neither ID starts with the other.`,
          );
        }
      }
    }

    const scopeLookup: Record<string | number, Scope> = {
      0: { runtimeId, renderId } as unknown as Scope,
    };
    // Ended branches and visit owners awaiting the branch enclosing them.
    const pending: Scope[] = [];
    const trackOwner = (scope = visitScope) => {
      if (
        (branchesEnabled || lazyEnabled || embedRenders) &&
        pending[pending.length - 1] !== scope
      ) {
        pending.push(scope);
      }
    };
    // Lazily creates scopes on first access so one that serialized no
    // props is indistinguishable from empty; scope 0 is the global.
    const getScope = (id: string | number) =>
      scopeLookup[+id || 0] || initScope(+id);
    const initScope = (id: number, scope = {} as Scope) => {
      scopeLookup[id] = scope;
      scope[AccessorProp.Id] = id;
      // Merging late data re-inits; a scope destroyed since its first
      // walk (0) must stay destroyed.
      scope[AccessorProp.Gen] ??= 1;
      scope[AccessorProp.Global] = scopeLookup[0];
      if (branchesEnabled && scope[AccessorProp.ClosestBranchId]) {
        scope[AccessorProp.ClosestBranch] = getScope(
          scope[AccessorProp.ClosestBranchId],
        ) as BranchScope;
      }
      return scope;
    };
    const serializeContext = ((
      partials: number | (Scope | number)[],
      registryId?: string,
    ) => {
      if (!Array.isArray(partials)) {
        return registryId
          ? boundFnRevive
            ? boundFnRevive(registryId, getScope(partials))
            : (_resumed[registryId] as RegisteredFn)(getScope(partials))
          : getScope(partials);
      }
      let scopeId = 0;
      for (let partial of partials) {
        if (typeof partial === "number") {
          scopeId += partial;
        } else {
          // Late partials merge into the same scope and may supply its branch.
          if (scopeLookup[scopeId]) {
            partial = Object.assign(scopeLookup[scopeId], partial);
          }
          if (scopeId) initScope(scopeId, partial);
          scopeId++;
        }
      }
    }) as SerializeContext;
    const createVisitBranches = (
      branchScopesStack: Opt<BranchScope>[] = [],
      branchStarts: Comment[] = [],
      curBranchScopes?: Opt<BranchScope>,
      reorderBranch?: BranchScope | 0,
      reorderDepth = 0,
    ) => {
      return (
        branchId?: number,
        branch?: BranchScope,
        endedBranches?: Opt<BranchScope>,
        accessor?: string,
        nodeAccessor?: string,
        singleNode?: boolean,
        parent = visit.parentNode!,
        startVisit: ChildNode = visit,
      ) => {
        // Reordered content walks after its enclosing branch ended, so the
        // branch it reorders into adopts what the span leaves unparented.
        if (visitType === ResumeSymbol.ReorderStart) {
          while (reorderBranch && pending.length >= reorderDepth) {
            adopt(pending.pop()!, reorderBranch);
          }
          // Generated reorder ids are not numeric and resolve to the global.
          if ((reorderBranch = (+lastToken && visitScope) as BranchScope)) {
            reorderDepth = pending.push(reorderBranch);
          }
          return;
        }

        if (visitType !== ResumeSymbol.BranchStart) {
          visitScope[nextToken(/* read accessor */)] =
            visitType === ResumeSymbol.BranchEndOnlyChildInParent ||
            visitType === ResumeSymbol.BranchEndSingleNodeOnlyChildInParent
              ? parent
              : visit;
          accessor = AccessorPrefix.BranchScopes + (nodeAccessor = lastToken);
          singleNode =
            visitType !== ResumeSymbol.BranchEnd &&
            visitType !== ResumeSymbol.BranchEndOnlyChildInParent;
          nextToken(/* read optional first branchId */);
        }

        while ((branchId = +lastToken)) {
          endedBranches = push(
            endedBranches,
            (branch = getScope(branchId) as BranchScope),
          );
          setParentBranch(branch, branch[AccessorProp.ClosestBranch]);
          if ((branch[AccessorProp.AwaitCounter] = render.p?.[branchId])?.i) {
            branch[AccessorProp.AwaitCounter].m = render.m as AwaitCounter["m"];
          }

          if (singleNode) {
            // Step back over resume comments to each branch's element,
            // stopping at the first child if misnested HTML moved it out.
            while (
              startVisit.previousSibling &&
              (startVisit = startVisit.previousSibling).nodeType >
                NodeType.Element
            );
            branch[AccessorProp.Owner] ??= visitScope;
            branch[AccessorProp.EndNode] = branch[AccessorProp.StartNode] =
              startVisit;
            if (visitType === ResumeSymbol.BranchEndNativeTag) {
              branch[MARKO_DEBUG ? getDebugKey(0, startVisit) : "a"] =
                startVisit;
            }
          } else {
            // Lets a resumed `<try>` find its branch in the owner without
            // serializing the accessor.
            branch[AccessorProp.BranchAccessor] = nodeAccessor;
            curBranchScopes = push(curBranchScopes, branch);
            if (accessor) {
              visitScope[accessor] = curBranchScopes;
              // Scope data is applied before visits, so a serialized
              // owner wins; this fills only branches without one.
              forEach(
                curBranchScopes,
                (scope) => (scope[AccessorProp.Owner] ??= visitScope),
              );
              curBranchScopes = branchScopesStack.pop();
            }
            startVisit = branchStarts.pop()!;
            if (parent !== startVisit.parentNode) {
              parent.prepend(startVisit);
            }
            branch[AccessorProp.StartNode] = startVisit;
            branch[AccessorProp.EndNode] =
              visit.previousSibling === startVisit
                ? startVisit
                : parent.insertBefore(new Text(), visit);
          }

          // Everything inside this branch has a larger id and its own scope
          // may sit on top as an owner, so `>=`; an empty stack compares false.
          while (
            (pending[pending.length - 1]?.[AccessorProp.Id] as number) >=
            branchId
          ) {
            adopt(pending.pop()!, branch);
          }

          nextToken(/* read optional next branchId */);
        }

        forEach(endedBranches, trackOwner);
        if (singleNode && endedBranches) {
          visitScope[accessor!] = Array.isArray(endedBranches)
            ? endedBranches.reverse()
            : endedBranches;
        }

        if (visitType === ResumeSymbol.BranchStart) {
          if (!endedBranches) {
            branchScopesStack.push(curBranchScopes);
            curBranchScopes = undefined;
          }
          branchStarts.push(visit);
        } else {
          trackOwner();
        }
      };
    };
    const nextToken = (_?: never) =>
      (lastToken = visitText.slice(
        lastTokenIndex,
        (lastTokenIndex =
          visitText.indexOf(" ", lastTokenIndex) + 1 || visitText.length + 1) -
          1,
      ));

    let channels: RenderData["b"];
    const processResumes = (resumes: ResumeData, effects: unknown[]) => {
      let i = 0;
      let serialized: ResumeData[number] | ReturnType<ResumeFn>;
      for (; i < resumes.length; i++) {
        serialized = resumes[i];
        if (typeof serialized === "string") {
          lastTokenIndex = 0;
          visitText = serialized;
          while (nextToken()) {
            if (/\D/.test(lastToken)) {
              lastEffect = _resumed[lastToken];
            } else {
              effects.push(lastEffect, getScope(lastToken));
            }
          }
        } else if (
          (lazyEnabled || embedRenders) &&
          typeof serialized === "object"
        ) {
          // A nested module can arrive before its embed entry enables waits.
          let blocked = !lazyEnabled;
          if (lazyEnabled) {
            for (const dep in serialized) {
              if (
                (blocked =
                  readyIds[dep] !== 1 ||
                  (channels![dep]?.n || 0) < serialized[dep])
              )
                break;
            }
          }
          if (blocked) {
            // Keep the wait and everything after it for the next pass.
            if (i) resumes.copyWithin(0, i);
            break;
          }
        } else {
          // A payload returns its scopes or applies them and ends in `,0`; only
          // nested lazy channels wait on the position of another stream.
          if (lazyEnabled) resumes.n = (resumes.n || 0) + 1;
          if ((serialized = (serialized as ResumeFn)(serializeContext))) {
            serializeContext(serialized);
          }
        }
      }
      resumes.length -= i;
      return i;
    };
    let lastEffect: unknown;
    let visit: Comment;
    let visitText: string;
    let visitType: ResumeSymbol;
    let visitScope: Scope;
    let lastToken: string;
    let lastTokenIndex: number;
    let visitBranches: undefined | (() => void);
    let htmlStart: Comment | undefined;
    let embedAnchor: Text | undefined;
    const resume = (effects: unknown[]) => {
      if (render.r) processResumes(render.r, effects);
      if (patchRoot && render[RenderDataProp.PatchBuild])
        render[RenderDataProp.PatchRoot] ||= getScope(ROOT_SCOPE_ID);

      let retained = 0;
      let waiting;
      if ((lazyEnabled || embedRenders) && (channels = render.b || render.e)) {
        // Only a later channel making progress can unblock an earlier wait.
        for (let retry = 1; retry;) {
          retry = waiting = 0;
          for (const readyId in channels) {
            const resumes = channels[readyId];
            if (
              resumes.length &&
              readyIds[readyId] === 1 &&
              processResumes(resumes, effects) &&
              lazyEnabled &&
              waiting
            ) {
              retry = 1;
            }
            waiting += resumes.length;
          }
        }
      }

      for (visit of render.v) {
        lastTokenIndex = render.i.length;
        visitText = visit.data;
        visitType = visitText[lastTokenIndex++] as ResumeSymbol;
        visitScope = getScope(nextToken(/* read scope id */));

        // Range checks sit behind their latch so they fold away with it;
        // a marker implies its consumer is bundled, so text needs no guard.
        if (
          dynamicHtmlEnabled &&
          visitType > ResumeSymbol.EmptyText &&
          visitType <= ResumeSymbol.HtmlEnd
        ) {
          if (visitType === ResumeSymbol.HtmlStart) {
            htmlStart = visit;
          } else {
            if (MARKO_DEBUG && visit.parentNode !== htmlStart!.parentNode) {
              console.error(
                "An unescaped placeholder (`$!{}`) rendered HTML that does not parse as a balanced fragment where it is placed (an unclosed, stray or misnested tag), so updating it removes the wrong nodes.",
              );
            }
            // Both markers join the claimed range so the first update
            // replaces them along with the server-rendered markup.
            visitScope[nextToken(/* read accessor */)] = htmlStart!;
            visitScope[AccessorPrefix.DynamicHTMLLastChild + lastToken] = visit;
            trackOwner();
          }
        } else if (branchesEnabled && visitType > ResumeSymbol.HtmlEnd) {
          (visitBranches ||= createVisitBranches())();
        } else if (
          // Html and branch visits both retain (compact) here until the
          // module that enables them lands, keeping html pairs whole.
          (lazyEnabled || embedRenders) &&
          channels &&
          visitType > ResumeSymbol.EmptyText
        ) {
          render.v[retained++] = visit;
        } else {
          // A reorder bound (a bare `{ data }`, see REORDER_RUNTIME_CODE)
          // lands here only without branches; it reads as an undefined node.
          visitScope[nextToken(/* read accessor */)] =
            visitType === ResumeSymbol.EmptyText
              ? visit.parentNode!.insertBefore(new Text(), visit)
              : visit.previousSibling!;
          // Lazy content may enable branches later; consecutive visits
          // usually share an owner, so one entry suffices.
          trackOwner();
        }

        // The first visit, once read, precedes any reorder container its chunk
        // holds back; the observer destroys the render once this disconnects.
        if (embedRenders && render.e && !embedAnchor && visit.parentNode) {
          if (!embedRenders.size) {
            new MutationObserver(removeEmbeds).observe(document, {
              childList: true,
              subtree: true,
            });
          }
          embedRenders.set(
            (embedAnchor = visit.parentNode.insertBefore(new Text(), visit)),
            [renderId, render, scopeLookup],
          );
        }
      }

      // A chunk's own script ends the walk, so its span closes here.
      if (branchesEnabled && visitBranches) {
        visitType = ResumeSymbol.ReorderStart;
        lastToken = "";
        visitBranches();
      }

      render.v.length = retained;
      // Once the stream and ready channels drain, the registry no longer
      // needs the scope lookup. An outstanding placeholder owns its own callback.
      if (!render.w && !waiting && !retained) {
        // A removed branch can leave the streamed body in its detached
        // container. Pending counters already captured their scripts.
        if (branchesEnabled) render.l = render.p = render.x = render.j = null;
        render.m = null;
      }
      return effects;
    };

    serializeContext._ = _resumed;

    return (render.m = (effects?: unknown[]) => {
      // An embed can start the runtime before the page registers its effects.
      if (embedRenders && !render.e && !readyIds[""]) return;
      // A client re-await merges effects with its own render before running.
      if (catchEnabled && effects) return resume(effects);
      try {
        isResuming = 1;
        runEffects(resume([]));
      } finally {
        isResuming = 0;
      }
    });
  }
}

export let isResuming: undefined | 0 | 1;

export function getRegisteredWithScope<T = unknown>(
  scope: Scope | undefined,
  id: string,
) {
  return (scope ? (_resumed[id] as RegisteredFn)(scope) : _resumed[id]) as T;
}

// A function stays registered only while shipped code references it.
export function _register<T>(id: string, factory: T) {
  return (_resumed[id] = factory);
}

export function _var_resume<T extends Signal<unknown>>(
  id: string,
  signal: T,
): T {
  _resumed[id] = (scope: Scope) => (value: unknown) => signal(scope, value);
  return signal;
}

export function _el(accessor: EncodedAccessor) {
  if (MARKO_DEBUG) {
    return (scope: Scope) => (_?: never) => _debug_el_read(scope[accessor]);
  } else {
    accessor = decodeAccessor(accessor as number);
    return (scope: Scope) => (_?: never) => scope[accessor];
  }
}

export function _el_resume(id: string, accessor: EncodedAccessor) {
  return (_resumed[id] = _el(accessor));
}

// A native dynamic tag's variable resumes off its parent's node visit, which
// holds the element, or the branch marker after it when branches resume.
export function _dynamic_tag_var_resume(accessor: EncodedAccessor) {
  if (!MARKO_DEBUG) accessor = decodeAccessor(accessor as number);
  _resumed[DYNAMIC_TAG_VAR_REGISTER_ID + accessor] =
    (scope: Scope) => (_?: never) => {
      const node = scope[accessor] as ChildNode;
      const el = node.nodeType > NodeType.Element ? node.previousSibling : node;
      return MARKO_DEBUG ? _debug_el_read(el) : el;
    };
}

// An ended branch is its own closest branch; anything else is an owner.
function adopt(scope: Scope, branch: BranchScope) {
  scope[AccessorProp.ClosestBranch] === scope
    ? scope !== branch && setParentBranch(scope as BranchScope, branch)
    : (scope[AccessorProp.ClosestBranch] = branch);
}

function removeEmbeds(_: MutationRecord[], observer: MutationObserver) {
  embedRenders!.forEach(removeDisconnectedEmbed);
  if (!embedRenders!.size) observer.disconnect();
}

function removeDisconnectedEmbed([id, data, scopes]: Embed, anchor: Text) {
  if (!anchor.isConnected) {
    embedRenders!.delete(anchor);
    if (curRenders[id] === data) delete curRenders[id];
    for (const key in scopes) destroyScope(scopes[key]);
  }
}
