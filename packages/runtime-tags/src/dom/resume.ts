import {
  branchesEnabled,
  decodeAccessor,
  dynamicHtmlEnabled,
} from "../common/helpers";
import {
  DEFAULT_RUNTIME_ID,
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
  RenderDataProp,
  ResumeSymbol,
  type Scope,
} from "../common/types";
import type { FlushDone } from "./patches/apply";
import { runEffects } from "./queue";
import { setParentBranch } from "./renderer";
import { destroyScope } from "./scope";
import { _debug_el_read, type Signal } from "./signals";
import { getDebugKey } from "./walker";

type ResumeFn = (ctx: SerializeContext) => 0 | (Scope | number)[];
// `n` counts the payloads a stream has run, the position a wait names.
type ResumeData = (string | number | Record<string, number> | ResumeFn)[] & {
  n?: number;
};
export interface SerializeContext {
  (data: number | (Scope | number)[], registryId?: string): unknown;
  _: Record<string, unknown>;
}
export interface Renders {
  (renderId: string): RenderData;
  [renderId: string]: RenderData;
}
export interface RenderData {
  // RuntimeID + ResumeID
  i: string;
  // Marked nodes to visit
  v: Comment[];
  // Resumes
  r?: ResumeData;
  // Walk
  w(): void;
  // Deserialize scopes and run scripts ("m" for marko)
  m?(effects: unknown[]): unknown[];
  // Ready stream resumes keyed by ready id.
  b?: Record<string, ResumeData>;
  /* --- Used by inline runtime --- */

  // Walked node lookup
  l: never;
  // Reorder-runtime
  x: never;
  // Reordered scripts
  j?: never;
  // Await counter lookup
  p?: Record<string | number, AwaitCounter>;
  // The server build a patch page's document named (`setPatchBuild`).
  [RenderDataProp.PatchBuild]?: string;
  // The server's account of what this render holds: the opaque token its
  // last patch response ended with, sent with the next request.
  [RenderDataProp.HeldShells]?: string;
  // Its last patch response, which the next one stops: of what it left waiting, only a
  // created `<await>` body's pending patches apply once it stopped.
  [RenderDataProp.PatchResponse]?: PatchResponse;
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
  // then the apply they run by.
  waiting?: [readyIds: string[], flush: string][],
  apply?: (flush: string, done: FlushDone) => void,
  // What its flushes report by, and what they leave to apply later (a waiting flush,
  // a created `<await>` body's pending patches).
  done?: FlushDone,
] & {
  // The run that put an await on hold. Stopping clears the slots but leaves this number.
  s?: number;
};
type RegisteredFn<S extends Scope = Scope> = (scope: S) => void;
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
export let curRenders: Renders;
let embedRenders:
  | undefined
  | Map<Text, [renderId: string, scopes: Record<string | number, Scope>]>;
// Each ready id's load entry ran (1, tested by identity), or the load triggers waiting on it.
// Only `ready()` and `onReady()` assign it, so apps without lazy tags fold its users.
let readyIds: undefined | Record<string, 1 | Resolve[]>;
let patchReady: undefined | (() => void);
let patchReadyFailed: undefined | ((readyId: string) => void);
// Lazy load support latch, set by `lazy.feat`, which an entry reaching lazy
// tags imports ahead of resume; other pages fold it and the retention away.
let lazyEnabled: undefined | 1;

// Rescans every render's ready channels: there is one per lazy module and a
// page loads few, so an index would cost more than the scan.
export function ready(readyId: string) {
  // A load entry runs once, so its id is not ready yet.
  ((readyIds ||= {})[readyId] as Resolve[] | undefined)?.forEach((resolve) =>
    resolve(),
  );
  readyIds[readyId] = 1;
  for (const renderId in curRenders) {
    runResumeEffects(curRenders[renderId]);
  }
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

export function isReady(readyId: string) {
  return readyIds?.[readyId] === 1;
}

// Whether the load entry of `readyId` ran; until it does, `ready()` resolves it.
export function onReady(readyId: string, resolve: Resolve) {
  return (
    (readyIds ||= {})[readyId] === 1 ||
    !((readyIds[readyId] ||= []) as Resolve[]).push(resolve)
  );
}

export function withLazy() {
  lazyEnabled = 1;
}

export function initEmbedded(readyId: string, runtimeId?: string) {
  if (!embedRenders) {
    embedRenders = new Map();
    // Checks each embedded render's anchor on every batch: pages hold few embeds
    // and isConnected is cheap, so filtering by mutation records saves nothing.
    new MutationObserver((_) => {
      for (const [anchor, [renderId, scopes]] of embedRenders!) {
        if (!anchor.isConnected) {
          embedRenders!.delete(anchor);
          delete curRenders[renderId];
          for (const id in scopes) {
            destroyScope(scopes[id]);
          }
        }
      }
    }).observe(document, { childList: true, subtree: true });
  }
  ready(readyId);
  init(runtimeId);
}

// Server-rendered content stays inert until this consumes its resume data; the
// page entry a bundler integration builds calls it, and a custom one must too.
export function init(runtimeId = DEFAULT_RUNTIME_ID) {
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

  const renders = (self as any)[runtimeId] as Renders | undefined;
  const defineRuntime = (desc: PropertyDescriptor) =>
    Object.defineProperty(self, runtimeId, desc);
  const initRuntime = (renders: Renders) =>
    defineRuntime({
      value: (curRenders = ((renderId: string) => {
        const render = (curRenders[renderId] =
          renders[renderId] || renders(renderId));
        const walk = render.w;
        const scopeLookup: Record<string | number, Scope> = {};
        // Ended branches and visit owners awaiting the branch enclosing them.
        const pending: Scope[] = [];
        // Lazily creates scopes on first access so one that serialized no
        // props is indistinguishable from empty; scope 0 is the global.
        const getScope = (id: string | number) =>
          scopeLookup[id] ||
          (+id
            ? initScope((scopeLookup[id] = { [AccessorProp.Id]: +id } as Scope))
            : (initGlobal() as unknown as Scope));
        const initGlobal = (_?: never) =>
          (scopeLookup[0] ||= {
            runtimeId,
            renderId,
          } as unknown as Scope) as unknown as Scope[typeof AccessorProp.Global];
        const initScope = (scope: Scope) => {
          // Merging late data re-inits; a scope destroyed since its first
          // walk (0) must stay destroyed.
          scope[AccessorProp.Gen] ??= 1;
          scope[AccessorProp.Global] = initGlobal();
          if (branchesEnabled && scope[AccessorProp.ClosestBranchId]) {
            scope[AccessorProp.ClosestBranch] = getScope(
              scope[AccessorProp.ClosestBranchId],
            ) as BranchScope;
          }
          return scope;
        };
        const applyScopes = (partials: (Scope | number)[]) => {
          let scopeId = partials[0] as number;
          for (let i = 1; i < partials.length; i++) {
            const partial = partials[i];
            if (typeof partial === "number") {
              scopeId += partial;
            } else {
              if (scopeId) {
                // Adopt the partial as the scope when new, else merge into
                // the existing one; re-init so a closest branch id applies.
                initScope(
                  Object.assign(
                    (scopeLookup[scopeId] ||=
                      ((partial[AccessorProp.Id] = scopeId), partial)),
                    partial,
                  ),
                );
              } else {
                Object.assign(initGlobal(), partial);
              }
              scopeId++;
            }
          }
        };
        const serializeContext = ((
          data: number | (Scope | number)[],
          registryId?: string,
        ) =>
          typeof data === "number"
            ? registryId
              ? boundFnRevive
                ? boundFnRevive(registryId, getScope(data))
                : (_resumed[registryId] as RegisteredFn)(getScope(data))
              : getScope(data)
            : applyScopes(data)) as SerializeContext;
        const createVisitBranches = (
          branchScopesStack: Opt<BranchScope>[] = [],
          branchStarts: Comment[] = [],
          curBranchScopes?: Opt<BranchScope>,
          reorderBranch?: BranchScope | 0,
          reorderDepth = 0,
          // An ended branch is its own closest branch; anything else is an owner.
          adopt = (scope: Scope, branch: BranchScope) =>
            scope[AccessorProp.ClosestBranch] === scope
              ? scope !== branch &&
                setParentBranch(scope as BranchScope, branch)
              : (scope[AccessorProp.ClosestBranch] = branch),
        ) => {
          return (
            branchId?: number,
            branch?: BranchScope,
            endedBranches?: BranchScope[],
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
              accessor =
                AccessorPrefix.BranchScopes + (nodeAccessor = lastToken);
              singleNode =
                visitType !== ResumeSymbol.BranchEnd &&
                visitType !== ResumeSymbol.BranchEndOnlyChildInParent;
              nextToken(/* read optional first branchId */);
            }

            while ((branchId = +lastToken)) {
              (endedBranches ||= []).push(
                (branch = getScope(branchId) as BranchScope),
              );
              setParentBranch(branch, branch[AccessorProp.ClosestBranch]);
              if ((branch[AccessorProp.AwaitCounter] = render.p?.[branchId])) {
                branch[AccessorProp.AwaitCounter].m = render.m;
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
                (pending.at(-1)?.[AccessorProp.Id] as number) >= branchId
              ) {
                adopt(pending.pop()!, branch);
              }

              nextToken(/* read optional next branchId */);
            }

            if (endedBranches) {
              // Avoids spreading into push, which is capped by engine
              // argument limits for very large branch lists.
              for (const ended of endedBranches) pending.push(ended);
              if (singleNode) {
                visitScope[accessor!] =
                  endedBranches.length > 1
                    ? endedBranches.reverse()
                    : endedBranches[0];
              }
            }

            if (visitType === ResumeSymbol.BranchStart) {
              if (!endedBranches) {
                branchScopesStack.push(curBranchScopes);
                curBranchScopes = undefined;
              }
              branchStarts.push(visit);
            } else {
              pending.push(visitScope);
            }
          };
        };
        const nextToken = (_?: never) =>
          (lastToken = visitText.slice(
            lastTokenIndex,
            (lastTokenIndex =
              visitText.indexOf(" ", lastTokenIndex) + 1 ||
              visitText.length + 1) - 1,
          ));
        const processResumes = (
          resumes: ResumeData = [],
          effects: unknown[],
        ) => {
          let i = 0;
          for (; i < resumes.length; i++) {
            let serialized: ResumeData[number] | ReturnType<ResumeFn> =
              resumes[i];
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
            } else if (readyIds && typeof serialized !== "function") {
              // A reorder reservation gate, swapped when its content arrives, or
              // a wait: each named module loaded and its stream that far along.
              if (
                typeof serialized === "number" ||
                !Object.keys(serialized).every(
                  (dep) =>
                    readyIds![dep] === 1 &&
                    (render.b![dep]?.n || 0) >=
                      (serialized as Record<string, number>)[dep],
                )
              ) {
                break;
              }
            } else {
              // A payload returns its scopes or applies them and ends in `,0`; only
              // pages with ready streams, where waits read it, count it.
              if (readyIds) resumes.n = (resumes.n || 0) + 1;
              if ((serialized = (serialized as ResumeFn)(serializeContext))) {
                applyScopes(serialized as (Scope | number)[]);
              }
            }
          }
          resumes.splice(0, i);
          return i;
        };
        let lastEffect: unknown;
        let visits: RenderData["v"];
        let visit: Comment;
        let visitText: string;
        let visitType: ResumeSymbol;
        let visitScope: Scope;
        let lastToken: string;
        let lastTokenIndex: number;
        let visitBranches: undefined | (() => void);
        let htmlStart: Comment | undefined;
        let embedAnchor: Text | undefined;
        serializeContext._ = _resumed;

        if (MARKO_DEBUG) {
          if (render.m) {
            throw new Error(
              `Marko rendered multiple times with $global.runtimeId as ${JSON.stringify(runtimeId)} and $global.renderId as ${JSON.stringify(renderId)}. Ensure each render into a page has a unique $global.renderId.`,
            );
          }

          for (const otherId in curRenders) {
            if (
              otherId !== renderId &&
              (otherId.startsWith(renderId) || renderId.startsWith(otherId))
            ) {
              console.error(
                `Marko rendered with $global.runtimeId as ${JSON.stringify(runtimeId)} and $global.renderId as both ${JSON.stringify(otherId)} and ${JSON.stringify(renderId)}, so one render claims the other's resume comments. Ensure no $global.renderId in a page starts another.`,
              );
            }
          }
        }

        render.m = (effects: unknown[]) => {
          processResumes(render.r, effects);

          if (readyIds && render.b) {
            // Process ready channels to a fixed point — draining one may
            // unblock another's deps marker.
            for (let progress: unknown = 1; progress;) {
              progress = 0;
              for (const readyId in readyIds) {
                const resumes = readyIds[readyId] === 1 && render.b[readyId];
                if (resumes && processResumes(resumes, effects)) {
                  progress = 1;
                }
              }
            }
          }

          let retained = 0;
          for (visit of (visits = render.v)) {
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
                visitScope[AccessorPrefix.DynamicHTMLLastChild + lastToken] =
                  visit;
                if (
                  (branchesEnabled || lazyEnabled) &&
                  pending[pending.length - 1] !== visitScope
                ) {
                  pending.push(visitScope);
                }
              }
            } else if (branchesEnabled && visitType > ResumeSymbol.HtmlEnd) {
              (visitBranches ||= createVisitBranches())();
            } else if (
              // Html and branch visits both retain (compact) here until the
              // lazy module that enables them lands, keeping html pairs whole.
              lazyEnabled &&
              render.b &&
              visitType > ResumeSymbol.EmptyText
            ) {
              visits[retained++] = visit;
            } else {
              // A reorder bound (a bare `{ data }`, see REORDER_RUNTIME_CODE)
              // lands here only without branches; it reads as an undefined node.
              visitScope[nextToken(/* read accessor */)] =
                visitType === ResumeSymbol.EmptyText
                  ? visit.parentNode!.insertBefore(new Text(), visit)
                  : visit.previousSibling!;
              // Lazy content may enable branches later; consecutive visits
              // usually share an owner, so one entry suffices.
              if (
                (branchesEnabled || lazyEnabled) &&
                pending[pending.length - 1] !== visitScope
              ) {
                pending.push(visitScope);
              }
            }

            // The first visit, once read, precedes any reorder container its chunk
            // holds back; the observer destroys the render once this disconnects.
            if (embedRenders && !embedAnchor && visit.parentNode) {
              embedRenders.set(
                (embedAnchor = visit.parentNode.insertBefore(
                  new Text(),
                  visit,
                )),
                [renderId, scopeLookup],
              );
            }
          }

          // A chunk's own script ends the walk, so its span closes here.
          if (branchesEnabled && visitBranches) {
            visitType = ResumeSymbol.ReorderStart;
            lastToken = "";
            visitBranches();
          }

          visits.length = retained;
          return effects;
        };

        render.w = (_?: never) => {
          walk();
          runResumeEffects(render);
        };

        return render;
      }) as Renders),
    });
  if (renders) {
    initRuntime(renders);
    for (const renderId in renders) {
      runResumeEffects((curRenders as Renders)(renderId));
    }
  } else {
    defineRuntime({
      configurable: true,
      set: initRuntime,
    });
  }
}

export let isResuming: undefined | 0 | 1;

function runResumeEffects(render: RenderData) {
  try {
    isResuming = 1;
    runEffects(render.m!([]));
  } finally {
    isResuming = 0;
  }
}

export function getRegisteredWithScope<T = unknown>(
  scope: Scope | undefined,
  id: string,
) {
  return (scope ? (_resumed[id] as RegisteredFn)(scope) : _resumed[id]) as T;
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

// Registers a function by reference: it stays registered only while code that ships reads it.
export function _register<T>(id: string, factory: T) {
  return (_resumed[id] = factory);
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
