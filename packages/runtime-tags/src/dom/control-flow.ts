import {
  assertNoNativeAttrTags,
  assertTagNameAsParsed,
  assertValidLoopKey,
  assertValidTagName,
} from "../common/errors";
import { forIn, forOf, forTo, forUntil } from "../common/for";
import {
  decodeAccessor,
  withBranches,
  isPromise,
  normalizeDynamicRenderer,
} from "../common/helpers";
import { toArray } from "../common/opt";
import {
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  type AwaitCounter,
  type BranchScope,
  type EncodedAccessor,
  NodeType,
  RendererProp,
  ReservedId,
  type Scope,
  SignalKey,
} from "../common/types";
import { onAbort } from "./abort-signal";
import { controllableSpreadHelpers } from "./controllable";
import { _attr_content, _attrs, _attrs_content, _attrs_script } from "./dom";
import {
  runEffects,
  pendingEffects,
  type PendingRender,
  prepareEffects,
  queueAsyncRender,
  queueEffect,
  queueLateRender,
  queuePendingRender,
  queueRender,
  run,
} from "./queue";
import {
  _content,
  createAndSetupBranch,
  createBranch,
  type Renderer,
  setupBranch,
  type SetupFn,
} from "./renderer";
import {
  collectScopes,
  destroyBranch,
  detachBranch,
  insertBranchBefore,
  removeAndDestroyBranch,
  syncGen,
} from "./scope";
import { type Signal, subscribeToScopeSet } from "./signals";
import { getDebugKey } from "./walker";

// The patch feature supplies the value that waits for a server flush.
let pendingPatchValue: object | undefined;
export function setPendingPatchValue(pending: object) {
  pendingPatchValue = pending;
}

// Installed by acts (`actAwaits`): a value an act's update makes pending keeps the act
// open until it settles, and one that shows it pending keeps the `<await>` body shown.
let actAwaits: undefined | ((promise: PromiseLike<unknown>) => unknown);
export function installActAwaits(awaits: NonNullable<typeof actAwaits>) {
  actAwaits = awaits;
}

export function _await_promise(
  nodeAccessor: EncodedAccessor,
  params?: Signal<unknown>,
) {
  if (!MARKO_DEBUG) nodeAccessor = decodeAccessor(nodeAccessor as number);
  const promiseAccessor = AccessorPrefix.Promise + nodeAccessor;
  const branchAccessor = AccessorPrefix.BranchScopes + nodeAccessor;
  const tryAccessor = AccessorPrefix.TryBranch + nodeAccessor;
  const resolveAwait = (
    scope: Scope,
    referenceNode: ChildNode,
    value: unknown,
  ) => {
    const awaitBranch = scope[branchAccessor] as BranchScope;
    if (awaitBranch[AccessorProp.DetachedAwait]) {
      awaitBranch[AccessorProp.PendingScopes] =
        awaitBranch[AccessorProp.PendingScopes]?.forEach(syncGen);
      setupBranch(awaitBranch[AccessorProp.DetachedAwait], awaitBranch);
      awaitBranch[AccessorProp.DetachedAwait] = 0;

      insertBranchBefore(
        awaitBranch,
        (scope[nodeAccessor] as ChildNode).parentNode!,
        scope[nodeAccessor] as ChildNode,
      );
      referenceNode.remove();
    } else if (pendingPatchValue) {
      // A patch can create rows even in an already mounted body. Initialize
      // those rows on settle without treating their live siblings as new.
      awaitBranch[AccessorProp.PendingScopes]?.forEach(
        syncGen,
        (awaitBranch[AccessorProp.PendingScopes] = undefined),
      );
    }
    params?.(awaitBranch, value);
    return awaitBranch;
  };
  const awaitPromise = (scope: Scope, promise: unknown): unknown => {
    // A newer value supersedes one deferred until the branch exists.
    if (!isPromise(scope[promiseAccessor])) scope[promiseAccessor] = 0;
    let awaitBranch = scope[branchAccessor] as BranchScope;
    const keepsBody =
      actAwaits &&
      isPromise(promise) &&
      actAwaits(promise) &&
      awaitBranch &&
      !awaitBranch[AccessorProp.DetachedAwait];
    // A patch may have walked the anchor before the body arrives. Hold any
    // placeholder even for a plain value, and otherwise defer that value as is.
    const waitingForBody =
      pendingPatchValue && !awaitBranch && scope[nodeAccessor];
    const tryBranch: BranchScope | undefined =
      scope[tryAccessor] ||
      ((waitingForBody || isPromise(promise)) &&
        !keepsBody &&
        findTryWithPlaceholder(scope)) ||
      awaitBranch;
    if (!tryBranch) {
      // If the value arrives first, queue the render so the nearest @catch
      // can handle errors thrown by the await body.
      const deferred = (scope[promiseAccessor] = (render?: Scope) =>
        deferred === scope[promiseAccessor] &&
        (waitingForBody && !render && !isPromise(promise)
          ? queueRender(scope, deferred, SignalKey.Unkeyed)
          : awaitPromise(scope, promise)));
      let settle: undefined | ((value: unknown) => void);
      let fail: undefined | ((error: unknown) => void);
      const awaitCounter =
        findTryWithPlaceholder(scope)?.[AccessorProp.AwaitCounter];
      // A rejection can show the catch before the body arrives. Once the body
      // exists, its await counter holds the effects until the value settles.
      if (
        waitingForBody &&
        promise !== pendingPatchValue &&
        isPromise(promise)
      ) {
        promise.then(
          (value) => (settle ? settle(value) : (promise = value)),
          (error) =>
            fail
              ? fail(error)
              : queueLateRender(scope, (_) => {
                  if (deferred === scope[promiseAccessor]) {
                    scope[promiseAccessor] = 0;
                    renderCatch(scope, error);
                  }
                }),
        );
        promise = {
          then(onValue: typeof settle, onError: typeof fail) {
            settle = onValue;
            fail = onError;
            return promise;
          },
        };
      }
      // Resume adopts the streamed branch when its placeholder completes.
      if (awaitCounter?.i) {
        const complete = awaitCounter.c;
        awaitCounter.c = (_?: never) =>
          complete() || queueAsyncRender(scope, deferred);
      }
      return;
    }

    if (!isPromise(promise)) {
      // Settle through the placeholder count if the body or a prior value waits.
      return waitingForBody || scope[tryAccessor]
        ? awaitPromise(scope, Promise.resolve(promise))
        : resolveAwait(scope, scope[nodeAccessor] as ChildNode, promise);
    }

    let awaitCounter = tryBranch[AccessorProp.AwaitCounter];

    if (!scope[tryAccessor]) {
      scope[tryAccessor] = tryBranch;
      // Destroying the await drops its value and releases its count after the
      // flush's renders, so an await swapped in keeps the `@placeholder` up.
      onAbort(scope, promiseAccessor, (_?: never) => {
        scope[promiseAccessor] = 0;
        if (scope[tryAccessor]) {
          queueAsyncRender(
            scope[tryAccessor],
            completeAwaitCounter,
            awaitCounter,
          );
        }
      });
      if (awaitBranch) {
        awaitBranch[AccessorProp.PendingRenders] ||= [];
      }
      if (tryBranch !== awaitBranch) {
        awaitCounter = startAwait(scope, tryBranch)!;
      } else {
        if (!awaitCounter?.i) {
          awaitCounter = createAwaitCounter(tryBranch, (_?: never) => {
            if (tryBranch === scope[branchAccessor]) {
              const anchor = scope[nodeAccessor] as ChildNode;
              if (anchor.parentNode) {
                const detachedParent = (scope[branchAccessor] as BranchScope)[
                  AccessorProp.StartNode
                ].parentNode!;
                if (detachedParent === anchor.parentNode) {
                  // Branch never detached (re-await raced its resolution);
                  // replacing the anchor with its own parent would cycle.
                  anchor.remove();
                } else {
                  anchor.replaceWith(detachedParent);
                }
              }
            }
          });
        }
        if (keepsBody) {
          awaitCounter.i++;
        } else {
          countAwait(awaitCounter, scope, (_) => {
            if (!awaitBranch[AccessorProp.DetachedAwait]) {
              awaitBranch[AccessorProp.StartNode].parentNode!.insertBefore(
                scope[nodeAccessor] as Node,
                awaitBranch[AccessorProp.StartNode],
              );
              detachBranch(tryBranch);
            }
          });
        }
      }
    }

    // Won't fix: a thenable that calls back synchronously runs before `thisPromise`
    // is set; adopting it through `Promise.resolve` would cost another promise.
    const thisPromise = (scope[promiseAccessor] = promise.then(
      (data) => {
        if (thisPromise === scope[promiseAccessor]) {
          const referenceNode = scope[nodeAccessor] as ChildNode;
          scope[promiseAccessor] = 0;

          if (!scope[branchAccessor]) {
            // A patch has already walked the anchor. Keep the placeholder
            // counted until the body arrives or the await is removed.
            if (pendingPatchValue && referenceNode) {
              scope[promiseAccessor] = (_?: never) => awaitPromise(scope, data);
            } else {
              // The value waits for its branch to stream in; complete so
              // `@placeholder` ends.
              scope[tryAccessor] = 0;
              awaitPromise(scope, data);
              awaitCounter!.c();
              run();
            }
          } else {
            // Queued late, so a value any render of this flush makes pending
            // supersedes this one and settles through the count it holds.
            queueLateRender(scope, (_) => {
              if (!scope[promiseAccessor]) {
                awaitBranch = resolveAwait(scope, referenceNode, data);

                const pendingRenders = awaitBranch[
                  AccessorProp.PendingRenders
                ] as PendingRender[] | undefined;
                awaitBranch[AccessorProp.PendingRenders] = 0;
                pendingRenders?.forEach(queuePendingRender);

                scope[tryAccessor] = 0;
                // Complete after the renders the resolved content queues, so an `<await>`
                // it starts is counted before `@placeholder` ends.
                queueLateRender(tryBranch, completeAwaitCounter, awaitCounter!);
              }
            });
          }
        }
      },
      (error) => {
        if (thisPromise === scope[promiseAccessor]) {
          scope[promiseAccessor] = 0;
          // Queued late too, so a value any render of this flush makes pending
          // supersedes this error.
          queueLateRender(scope, (_) => {
            if (!scope[promiseAccessor]) {
              scope[tryAccessor] = 0;
              if (tryBranch === awaitBranch) {
                awaitCounter!.i = 0;
              } else {
                // An uncaught error drops the current flush. Complete in the next
                // one, which skips the branch if the catch destroyed it.
                queueMicrotask((_?: never) =>
                  queueAsyncRender(
                    tryBranch,
                    completeAwaitCounter,
                    awaitCounter!,
                  ),
                );
              }
              renderCatch(scope, error);
            }
          });
        }
      },
    ));
  };

  return awaitPromise;
}

export function _await_content(
  nodeAccessor: EncodedAccessor,
  template?: string | 0,
  walks?: string | 0,
  setup?: SetupFn | 0,
) {
  if (!MARKO_DEBUG) nodeAccessor = decodeAccessor(nodeAccessor as number);
  const branchAccessor = AccessorPrefix.BranchScopes + nodeAccessor;
  const renderer = _content("", template, walks, setup)();
  return (scope: Scope) => {
    const pendingScopes = collectScopes(
      (_?: never) =>
        ((scope[branchAccessor] = createBranch(
          scope[AccessorProp.Global],
          renderer,
          scope,
          (scope[nodeAccessor] as ChildNode).parentNode!,
        ))[AccessorProp.DetachedAwait] = renderer),
    );
    (scope[branchAccessor] as BranchScope)[AccessorProp.PendingScopes] =
      pendingScopes;
  };
}

export function startAwait(
  scope: Scope,
  tryBranch = findTryWithPlaceholder(scope),
): AwaitCounter | undefined {
  if (!tryBranch) return;
  let awaitCounter = tryBranch[AccessorProp.AwaitCounter];
  if (!awaitCounter?.i) {
    awaitCounter = createAwaitCounter(tryBranch, (_?: never) =>
      dismissPlaceholder(tryBranch),
    );
  }
  countAwait(awaitCounter, tryBranch, (_) => {
    // Parented beside the try for effects and awaits; the try still catches its errors.
    (tryBranch[AccessorProp.PlaceholderBranch] = createAndSetupBranch(
      tryBranch[AccessorProp.Global],
      (
        tryBranch[AccessorProp.PlaceholderContent] as ReturnType<
          typeof _content
        >
      )(),
      tryBranch[AccessorProp.Owner]!,
      tryBranch[AccessorProp.StartNode].parentNode!,
    ))[AccessorProp.TryBranch] = tryBranch;
    insertBranchBefore(
      tryBranch[AccessorProp.PlaceholderBranch],
      tryBranch[AccessorProp.StartNode].parentNode!,
      tryBranch[AccessorProp.StartNode],
    );
    detachBranch(tryBranch);
  });
  return awaitCounter;
}

function countAwait(
  awaitCounter: AwaitCounter,
  scope: Scope,
  render: (scope: Scope) => void,
) {
  if (!awaitCounter.i++) {
    requestAnimationFrame(
      (_) =>
        awaitCounter.i &&
        runEffects(
          prepareEffects((_?: never) =>
            queueRender(scope, render, SignalKey.Unkeyed),
          ),
        ),
    );
  }
}

function completeAwaitCounter(_scope: Scope, awaitCounter: AwaitCounter) {
  const resume = awaitCounter.m;
  awaitCounter.c();
  if (resume) {
    const fnScopes = new Map<unknown, Set<Scope>>();
    const effects = resume([]);
    for (let i = 0; i < pendingEffects.length;) {
      const fn = pendingEffects[i++];
      let scopes = fnScopes.get(fn);
      if (!scopes) {
        fnScopes.set(fn, (scopes = new Set()));
      }
      scopes.add(pendingEffects[i++] as Scope);
    }
    for (let i = 0; i < effects.length;) {
      const fn = effects[i++] as any;
      const scope = effects[i++] as Scope;
      if (!fnScopes.get(fn)?.has(scope)) {
        queueEffect(scope, fn);
      }
    }
  }
}

function createAwaitCounter(tryBranch: BranchScope, done: () => void) {
  const awaitCounter: AwaitCounter = (tryBranch[AccessorProp.AwaitCounter] = {
    i: 0,
    c() {
      if (MARKO_DEBUG && awaitCounter.i < 1) {
        throw new Error("An await counter completed more counts than it took.");
      }
      if (--awaitCounter.i) return 1;
      done();
      queuePendingEffects(tryBranch);
    },
  });
  return awaitCounter;
}

// Not itself an effect, so only the effects it queues defer to a `<try>` still pending.
export function queuePendingEffects(tryBranch: BranchScope) {
  // `forEach`'s second argument clears each list and set as it is read, so an
  // effect deferred again starts a new one.
  tryBranch[AccessorProp.PendingEffectScopes]?.forEach(
    (scope) =>
      scope[AccessorProp.PendingEffects]!.forEach(
        (fn) => queueEffect(scope, fn),
        (scope[AccessorProp.PendingEffects] = null),
      ),
    (tryBranch[AccessorProp.PendingEffectScopes] = null),
  );
}

function dismissPlaceholder(tryBranch: BranchScope) {
  const placeholderBranch = tryBranch[AccessorProp.PlaceholderBranch];
  if (placeholderBranch) {
    tryBranch[AccessorProp.PlaceholderBranch] = 0;
    insertBranchBefore(
      tryBranch,
      placeholderBranch[AccessorProp.StartNode].parentNode!,
      placeholderBranch[AccessorProp.StartNode],
    );
    removeAndDestroyBranch(placeholderBranch);
  }
}

export function _try(
  nodeAccessor: EncodedAccessor,
  template?: string | 0,
  walks?: string | 0,
  setup?: SetupFn | 0,
  placeholderContent?: ReturnType<typeof _content> | 0,
  catchContent?: ReturnType<typeof _content>,
) {
  if (!MARKO_DEBUG) nodeAccessor = decodeAccessor(nodeAccessor as number);
  const renderer = _content("", template, walks, (branch) => {
    branch[AccessorProp.BranchAccessor] = nodeAccessor;
    branch[AccessorProp.CatchContent] = catchContent;
    branch[AccessorProp.PlaceholderContent] = placeholderContent || undefined;
    // A throw reaches this `<try>` from the queue, once the body is in its owner.
    try {
      setup && setup(branch);
    } catch (error) {
      queueRender(branch, renderCatch, SignalKey.SetupThrow, error);
    }
  })();

  // `@catch` and `@placeholder` are static, so this runs once, in setup: the body sets up
  // before it connects, as any branch is.
  return (scope: Scope) =>
    setBranch(scope, nodeAccessor as string, renderer, createAndSetupBranch);
}

// A `let` written only by `enableCatchContent` (`catch-content.feat`), so a page with no
// `@catch` folds `renderCatch` down to its rethrow.
let catchContentEnabled: undefined | 1;
export function enableCatchContent() {
  catchContentEnabled = 1;
}

// Catching destroys the content branch (and its subscriptions) for good: a new
// promise can't recover the boundary, only re-rendering the `<try>` itself.
export function renderCatch(scope: Scope, error?: unknown) {
  const tryWithCatch = catchContentEnabled && findTryWithCatch(scope);
  if (!tryWithCatch) {
    throw error;
  } else {
    const owner = tryWithCatch[AccessorProp.Owner]!;
    const placeholderBranch = tryWithCatch[AccessorProp.PlaceholderBranch];
    const counter = tryWithCatch[AccessorProp.AwaitCounter];
    if (placeholderBranch) {
      if (counter) {
        // Later chunks can add counts after cancellation. Keep reporting pending
        // so they neither swap in the discarded body nor queue its effects.
        counter.c = (_?: never) => 1;
        counter.m = counter.i = 0;
      }
      owner[
        AccessorPrefix.BranchScopes + tryWithCatch[AccessorProp.BranchAccessor]
      ] = placeholderBranch;
      destroyBranch(tryWithCatch);
    }
    // Set up with its error before it connects, as any branch is: the creator is
    // `createAndSetupBranch` with the error as its params value.
    try {
      setBranch(
        owner,
        tryWithCatch[AccessorProp.BranchAccessor],
        tryWithCatch[AccessorProp.CatchContent](),
        ($global, renderer: Renderer, parentScope, parentNode) => {
          const branch = setupBranch(
            renderer,
            createBranch($global, renderer, parentScope, parentNode),
          );
          renderer[RendererProp.Params]?.(branch, error);
          return branch;
        },
      );
    } catch (catchError) {
      // A throw removes what the `@catch` was replacing, then reaches an outer `<try>`.
      removeAndDestroyBranch(
        owner[
          AccessorPrefix.BranchScopes +
            tryWithCatch[AccessorProp.BranchAccessor]
        ],
      );
      renderCatch(owner, catchError);
    }
  }
}

// `ParentBranch` links a branch to its enclosing one (on resume through the serialized
// closest branch id and markers), and a `@placeholder` is parented beside its `<try>`.
export function findTryWithPlaceholder(scope: Scope) {
  let branch = scope[AccessorProp.ClosestBranch];
  while (branch && !branch[AccessorProp.PlaceholderContent]) {
    branch = branch[AccessorProp.ParentBranch];
  }
  return branch;
}

// A `@placeholder`'s errors belong to its own `<try>`, which it reaches through `TryBranch`.
function findTryWithCatch(scope: Scope) {
  let branch = scope[AccessorProp.ClosestBranch];
  while (branch && !branch[AccessorProp.CatchContent]) {
    branch =
      branch[AccessorProp.TryBranch] || branch[AccessorProp.ParentBranch];
  }
  return branch;
}

export const _if = /*@__PURE__*/ withBranches(
  (
    nodeAccessor: EncodedAccessor,
    ...branchesArgs: (string | SetupFn | 0)[]
  ) => {
    if (!MARKO_DEBUG) nodeAccessor = decodeAccessor(nodeAccessor as number);
    const branchAccessor = AccessorPrefix.ConditionalRenderer + nodeAccessor;
    const branches: Renderer[] = [];
    let i = 0;
    while (i < branchesArgs.length) {
      branches.push(
        _content(
          "",
          branchesArgs[i++] as string | 0 | undefined,
          branchesArgs[i++] as string | 0 | undefined,
          branchesArgs[i++] as SetupFn | 0 | undefined,
        )(),
      );
    }
    return (scope: Scope, newBranch: number) => {
      // Resume elides a renderer index of 0, so a resumed scope's absent index
      // means 0 -- gated on having branch scopes so a fresh scope still renders.
      if (
        newBranch !==
        ((scope[branchAccessor] as number) ??
          (scope[AccessorPrefix.BranchScopes + nodeAccessor] && 0))
      ) {
        setBranch(
          scope,
          nodeAccessor as string,
          branches[(scope[branchAccessor] = newBranch)],
          createAndSetupBranch,
        );
      }
    };
  },
);

// The `<show>` body always exists, so this signal never renders; it only moves
// the body's range in/out of a detached fragment (SSR hides it in a `<t hidden>` wrapper).
export const _show = /*@__PURE__*/ withBranches(
  (nodeAccessor: EncodedAccessor, startNodeAccessor?: EncodedAccessor) => {
    if (!MARKO_DEBUG) {
      nodeAccessor = decodeAccessor(nodeAccessor as number);
      if (startNodeAccessor != null) {
        startNodeAccessor = decodeAccessor(startNodeAccessor as number);
      }
    }
    const rangeAccessor = AccessorPrefix.BranchScopes + nodeAccessor;
    return (scope: Scope, display: unknown) => {
      // The reference node is the parent element when the `<show>` is its only
      // child, otherwise a marker node just after the body.
      const referenceNode = scope[nodeAccessor] as ChildNode;
      const onlyChild = referenceNode.nodeType < NodeType.Text;
      const parentNode = onlyChild
        ? (referenceNode as unknown as ParentNode & Element)
        : referenceNode.parentNode!;
      let range = scope[rangeAccessor] as BranchScope | undefined;

      if (!range) {
        // Client render: the body starts at its start marker or is one element;
        // an only child has no markers, so an empty text starts its body.
        range = scope[rangeAccessor] = {} as BranchScope;
        range[AccessorProp.StartNode] = onlyChild
          ? parentNode.insertBefore(new Text(), parentNode.firstChild)
          : startNodeAccessor
            ? (scope[startNodeAccessor as Accessor] as ChildNode)
            : referenceNode.previousSibling!;
      }

      // Resumed hidden, the `<t hidden>` wrapper hides the body in place until
      // shown, then gives way to its children after an empty text that starts it.
      const startNode = range[AccessorProp.StartNode];
      if (
        range[AccessorProp.Id] &&
        (startNode as Partial<Element>).tagName === "T"
      ) {
        if (display) {
          startNode.replaceWith(
            (range[AccessorProp.StartNode] = new Text()),
            ...startNode.childNodes,
          );
        }
      } else if (display) {
        // Body control flow can replace any node but the start, so a hidden body
        // is the whole fragment its start was parked in.
        if (startNode.parentNode !== parentNode) {
          parentNode.insertBefore(
            startNode.parentNode!,
            onlyChild ? null : referenceNode,
          );
        }
      } else if (startNode.parentNode === parentNode) {
        range[AccessorProp.EndNode] = onlyChild
          ? parentNode.lastChild!
          : referenceNode.previousSibling!;
        detachBranch(range);
      }
    };
  },
);

// `_content` bakes one id per section, so its instances share it and only their owner
// tells them apart; ownerless renderers keep the bare id.
export function rendererKey(renderer: Renderer | undefined) {
  // Only owner-bound content is qualified; a Class API interop renderer has no
  // owner, so its id alone is its key.
  return renderer?.[RendererProp.Owner]
    ? renderer[RendererProp.Id] +
        // Debug ids can start with a digit, so they need the space; optimized
        // builds keep it too so the key has one format.
        " " +
        renderer[RendererProp.Owner][AccessorProp.Id]
    : renderer?.[RendererProp.Id];
}

// A `let` the minifier joins with the declarations beside it; a `const` splits them.
export let _dynamic_tag = /*@__PURE__*/ withBranches(
  (
    nodeAccessor: EncodedAccessor,
    getContent?: ((scope: Scope) => Renderer) | 0,
    getTagVar?: (() => (scope: Scope, value?: unknown) => void) | 0,
    inputIsArgs?: 1,
  ): Signal<Renderer | string | undefined> => {
    // The walker reserves the variable's scope offset right after the node.
    const scopeOffsetAccessor =
      getTagVar &&
      (MARKO_DEBUG
        ? getDebugKey(
            +(nodeAccessor as string).slice(
              (nodeAccessor as string).lastIndexOf("/") + 1,
            ) + ReservedId.ScopeOffset,
            "#scopeOffset",
          )
        : decodeAccessor((nodeAccessor as number) + ReservedId.ScopeOffset));
    if (!MARKO_DEBUG) nodeAccessor = decodeAccessor(nodeAccessor as number);
    const childScopeAccessor = AccessorPrefix.BranchScopes + nodeAccessor;
    const rendererAccessor = AccessorPrefix.ConditionalRenderer + nodeAccessor;
    // Built whole before it is inserted: the variable is bound before setup,
    // whose `<return>` calls it.
    const createTagBranch = (
      $global: Scope[typeof AccessorProp.Global],
      tagNameOrRenderer: Renderer | string,
      scope: Scope,
      parentNode: ParentNode,
    ) => {
      if (MARKO_DEBUG && typeof tagNameOrRenderer === "string") {
        assertValidTagName(tagNameOrRenderer);
        assertTagNameAsParsed(scope[rendererAccessor], tagNameOrRenderer);
      }

      const branch = createBranch(
        $global,
        tagNameOrRenderer,
        scope,
        parentNode,
      );
      if (typeof tagNameOrRenderer === "string") {
        // Keyed by its element, as the signal below keys a resumed native tag.
        scope[rendererAccessor] =
          branch[MARKO_DEBUG ? `#${tagNameOrRenderer.toLowerCase()}/0` : "a"] =
          branch[AccessorProp.StartNode] =
          branch[AccessorProp.EndNode] =
            document.createElementNS(
              tagNameOrRenderer === "svg"
                ? "http://www.w3.org/2000/svg"
                : tagNameOrRenderer === "math"
                  ? "http://www.w3.org/1998/Math/MathML"
                  : (parentNode as Element).namespaceURI,
              tagNameOrRenderer,
            );
      }

      if (getTagVar) {
        branch[AccessorProp.TagVariable] = (value: unknown) =>
          getTagVar()(scope, value);
        bindTagVar!(
          scope,
          branch,
          scope[scopeOffsetAccessor as Accessor],
          tagNameOrRenderer,
        );
      }

      if (typeof tagNameOrRenderer !== "string") {
        setupBranch(tagNameOrRenderer, branch);
      } else if (getContent) {
        _attr_content(
          branch,
          MARKO_DEBUG ? `#${tagNameOrRenderer.toLowerCase()}/0` : "a",
          getContent(scope),
        );
      }

      return branch;
    };
    return (scope, newRenderer, getInput?: () => any) => {
      const normalizedRenderer =
        normalizeDynamicRenderer<Renderer>(newRenderer);
      // The server writes no key for a native tag or a body with no tag: the
      // branch resume built tells which, a native tag's starting at its element.
      scope[rendererAccessor] ??=
        scope[childScopeAccessor] &&
        (scope[childScopeAccessor][AccessorProp.StartNode].localName
          ? scope[childScopeAccessor][AccessorProp.StartNode]
          : 0);
      if (
        // A native tag is keyed by its element, which no renderer's id equals
        // and whose name the DOM holds.
        typeof normalizedRenderer === "string"
          ? scope[rendererAccessor]?.localName !== normalizedRenderer
          : scope[rendererAccessor] !==
            // With no key nothing rendered here, so a first render without a tag
            // runs too: it sets the variable and renders the body.
            (scope[rendererAccessor] = rendererKey(normalizedRenderer) || 0)
      ) {
        let renderer: Renderer | string | undefined = normalizedRenderer;
        if (renderer) {
          setBranch(scope, nodeAccessor as string, renderer, createTagBranch);
        } else {
          if (getTagVar) {
            // A falsy name has no tag, so no variable, even where its body renders.
            getTagVar()(scope);
          }
          // A falsy name renders the body in its place.
          setBranch(
            scope,
            nodeAccessor as string,
            (renderer = getContent ? getContent(scope) : undefined),
            createAndSetupBranch,
          );
        }
        if (typeof renderer !== "string" && renderer?.[RendererProp.Accessor]) {
          subscribeToScopeSet(
            renderer[RendererProp.Owner]!,
            renderer[RendererProp.Accessor],
            scope[childScopeAccessor],
          );
        }
      }

      if (normalizedRenderer) {
        const childScope = scope[childScopeAccessor] as Scope;
        const args = getInput?.();
        if (typeof normalizedRenderer === "string") {
          const nodeAccessor = MARKO_DEBUG
            ? `#${normalizedRenderer.toLowerCase()}/0`
            : "a";
          if (MARKO_DEBUG) {
            assertNoNativeAttrTags(
              normalizedRenderer,
              inputIsArgs ? args[0] : args,
            );
          }
          (getContent ? _attrs : _attrs_content)(
            childScope,
            nodeAccessor,
            (inputIsArgs ? args[0] : args) || {},
            controllableSpreadHelpers[
              (childScope[nodeAccessor] as Element).tagName
            ],
          );

          if (
            childScope[AccessorPrefix.EventAttributes + nodeAccessor] ||
            childScope[AccessorPrefix.ControlledHandler + nodeAccessor]
          ) {
            queueEffect(childScope, dynamicTagScript);
          }
        } else {
          normalizedRenderer[RendererProp.LocalClosures]?.(childScope);

          if (normalizedRenderer[RendererProp.Params]) {
            if (inputIsArgs) {
              normalizedRenderer[RendererProp.Params]!(
                childScope,
                (normalizedRenderer as any)._ ? args[0] : args,
              );
            } else {
              const inputWithContent = getContent
                ? { ...args, content: getContent(scope) }
                : args || {};
              normalizedRenderer[RendererProp.Params]!(
                childScope,
                (normalizedRenderer as any)._
                  ? inputWithContent
                  : [inputWithContent],
              );
            }
          }
        }
      }
    };
  },
);

// Specialized `_dynamic_tag` for a content passthrough: the caller guarantees a
// normalized content `Renderer` (or undefined) rendered with no input or parameters.
export const _dynamic_tag_content = /*@__PURE__*/ withBranches(
  (nodeAccessor: EncodedAccessor): Signal<Renderer | undefined> => {
    if (!MARKO_DEBUG) nodeAccessor = decodeAccessor(nodeAccessor as number);
    const childScopeAccessor = AccessorPrefix.BranchScopes + nodeAccessor;
    const rendererAccessor = AccessorPrefix.ConditionalRenderer + nodeAccessor;
    return (scope, renderer) => {
      if (
        scope[rendererAccessor] !==
        (scope[rendererAccessor] = rendererKey(renderer))
      ) {
        setBranch(
          scope,
          nodeAccessor as string,
          renderer,
          createAndSetupBranch,
        );

        if (renderer?.[RendererProp.Accessor]) {
          subscribeToScopeSet(
            renderer[RendererProp.Owner]!,
            renderer[RendererProp.Accessor],
            scope[childScopeAccessor],
          );
        }
      }

      renderer?.[RendererProp.LocalClosures]?.(scope[childScopeAccessor]);
    };
  },
);

// A dynamic tag's variable lives in `dynamic-tag-var.feat`, which the
// compiler imports with one; bundles without one fold this away.
export let bindTagVar:
  | undefined
  | ((
      scope: Scope,
      branch: BranchScope,
      scopeKey: number,
      renderer: Renderer | string,
    ) => void);
export function installDynamicTagVar(bind: NonNullable<typeof bindTagVar>) {
  bindTagVar = bind;
}

export function dynamicTagScript(branch: Scope) {
  _attrs_script(
    branch,
    MARKO_DEBUG
      ? `#${(branch[AccessorProp.Renderer] as string).toLowerCase()}/0`
      : "a",
  );
}

export function setBranch<T>(
  scope: Scope,
  nodeAccessor: Accessor,
  newRenderer: T,
  createBranch: (
    $global: Scope[typeof AccessorProp.Global],
    renderer: NonNullable<T>,
    parentScope: Scope,
    parentNode: ParentNode,
  ) => BranchScope,
) {
  const referenceNode = scope[nodeAccessor] as Comment | Element;
  const prevBranch = scope[AccessorPrefix.BranchScopes + nodeAccessor] as
    | BranchScope
    | undefined;
  const parentNode =
    referenceNode.nodeType > NodeType.Element
      ? (prevBranch?.[AccessorProp.StartNode] || referenceNode).parentNode!
      : (referenceNode as ParentNode);
  const newBranch = (scope[AccessorPrefix.BranchScopes + nodeAccessor] =
    newRenderer &&
    createBranch(scope[AccessorProp.Global], newRenderer, scope, parentNode));
  if (referenceNode === parentNode) {
    if (prevBranch) {
      destroyBranch(prevBranch);
      referenceNode.textContent = "";
    }

    if (newBranch) {
      insertBranchBefore(newBranch, parentNode, null);
    }
  } else if (prevBranch) {
    if (newBranch) {
      insertBranchBefore(
        newBranch,
        parentNode,
        prevBranch[AccessorProp.StartNode],
      );
    } else {
      parentNode.insertBefore(
        referenceNode,
        prevBranch[AccessorProp.StartNode],
      );
    }

    removeAndDestroyBranch(prevBranch);
  } else if (newBranch) {
    insertBranchBefore(newBranch, parentNode, referenceNode);
    referenceNode.remove();
  }
}

export const loop = /*@__PURE__*/ withBranches(
  <T extends unknown[] = unknown[]>(
    forEach: (
      value: T,
      cb: (key: unknown, a: unknown, b?: unknown) => void,
    ) => void,
    reorder?: typeof reorderKeyed,
  ) =>
    (
      nodeAccessor: EncodedAccessor,
      template?: string | 0,
      walks?: string | 0,
      setup?: SetupFn | 0,
      params?: (scope: Scope, a: unknown, b: unknown) => void,
    ) => {
      if (!MARKO_DEBUG) nodeAccessor = decodeAccessor(nodeAccessor as number);
      const scopesAccessor = AccessorPrefix.BranchScopes + nodeAccessor;
      const keyedScopesAccessor = AccessorPrefix.KeyedScopes + nodeAccessor;
      const renderer = _content("", template, walks, setup)();
      return (scope: Scope, value: T) => {
        const referenceNode = scope[nodeAccessor] as Element | Comment | Text;
        const oldScopes = toArray<BranchScope>(scope[scopesAccessor]);
        const newScopes: BranchScope[] = [];
        scope[keyedScopesAccessor] = null;
        const oldLen = oldScopes.length;
        const parentNode = (
          referenceNode.nodeType > NodeType.Element
            ? referenceNode.parentNode ||
              oldScopes[0]?.[AccessorProp.StartNode].parentNode
            : referenceNode
        ) as Element;
        let oldScopesByKey: Map<unknown, BranchScope> | undefined;
        let hasPotentialMoves: undefined | 1;
        let start = 0;

        if (MARKO_DEBUG) {
          // eslint-disable-next-line no-var
          var seenKeys = new Set<unknown>();
        }

        forEach(value, (key, a, b) => {
          if (MARKO_DEBUG) {
            assertValidLoopKey(key, seenKeys);
          }

          const i = newScopes.length;
          const oldScope = oldScopes[i];
          let branch =
            oldLen &&
            (oldScopesByKey || key !== (oldScope?.[AccessorProp.LoopKey] ?? i)
              ? (oldScopesByKey ||= oldScopes.reduce(
                  (map, scope, j) =>
                    j < i
                      ? map
                      : ((scope[AccessorProp.LoopIndex] = j),
                        map.set(scope[AccessorProp.LoopKey] ?? j, scope)),
                  new Map<unknown, BranchScope>(),
                )).get(key)
              : oldScope && (start++, oldScope));
          if (branch) {
            hasPotentialMoves = 1;
            oldScopesByKey?.delete(key);
            branch[AccessorProp.LoopKey] = key;
          } else {
            // Keyed before its setup, which can read the key.
            (branch = createBranch(
              scope[AccessorProp.Global],
              renderer,
              scope,
              parentNode,
            ))[AccessorProp.LoopKey] = key;
            setupBranch(renderer, branch);
          }
          newScopes.push(branch);
          params?.(branch, a, b);
        });
        // Owned once every row rendered: a row that throws leaves the old rows owned.
        scope[scopesAccessor] = newScopes;

        const newLen = newScopes.length;
        const hasSiblings = referenceNode !== parentNode;
        let afterReference: null | Node = null;
        let oldEnd = oldLen - 1;
        let newEnd = newLen - 1;

        if (hasSiblings) {
          if (oldLen) {
            afterReference =
              oldScopes[oldEnd][AccessorProp.EndNode].nextSibling;
            if (!newLen) {
              parentNode.insertBefore(referenceNode, afterReference);
            }
          } else if (newLen) {
            afterReference = referenceNode.nextSibling;
            referenceNode.remove();
          }
        }

        if (!hasPotentialMoves) {
          // Fast path: if we never match an existing branch, we can directly add or remove all scopes.
          if (oldLen) {
            oldScopes.forEach(
              hasSiblings ? removeAndDestroyBranch : destroyBranch,
            );
            if (!hasSiblings) {
              parentNode.textContent = "";
            }
          }

          for (const newScope of newScopes) {
            insertBranchBefore(newScope, parentNode, afterReference);
          }

          return;
        }

        if (oldScopesByKey) {
          oldScopesByKey.forEach(removeAndDestroyBranch);
        } else {
          for (let i = newLen; i < oldLen; i++) {
            removeAndDestroyBranch(oldScopes[i]);
          }
        }

        // Skip common suffix
        while (
          oldEnd >= start &&
          newEnd >= start &&
          oldScopes[oldEnd] === newScopes[newEnd]
        ) {
          oldEnd--;
          newEnd--;
        }

        // Update afterReference to account for common suffix
        if (oldEnd + 1 < oldLen) {
          afterReference = oldScopes[oldEnd + 1][AccessorProp.StartNode];
        }

        if (start > oldEnd || start > newEnd) {
          for (let i = start; i <= newEnd; i++) {
            insertBranchBefore(newScopes[i], parentNode, afterReference);
          }
          return;
        }

        // Unreachable for an unkeyed loop: its paired branches never move.
        reorder!(newScopes, start, newEnd, parentNode, afterReference);
      };
    },
);

export const _for_of = /*@__PURE__*/ loop<
  [all: unknown[], by?: (item: unknown, index: number) => unknown]
>(([all, by], cb) => {
  by ||= bySecondArg;
  if (typeof by === "string") {
    forOf(all, (item, i) => cb((item as Record<string, unknown>)[by], item, i));
  } else {
    forOf(all, (item, i) => cb(by(item, i), item, i));
  }
}, reorderKeyed);

export const _for_in = /*@__PURE__*/ loop<
  [obj: {}, by?: (key: string, v: unknown) => unknown]
>(([obj, by], cb) => {
  by ||= byFirstArg;
  forIn(obj, (key, value) => cb(by(key, value), key, value));
}, reorderKeyed);

export const _for_to = /*@__PURE__*/ loop<
  [to: number, from?: number, step?: number, by?: (v: number) => unknown]
>(([to, from, step, by], cb) => {
  by ||= byFirstArg;
  forTo(to, from, step, (v) => cb(by(v), v));
}, reorderKeyed);

export const _for_until = /*@__PURE__*/ loop<
  [until: number, from?: number, step?: number, by?: (v: number) => unknown]
>(([until, from, step, by], cb) => {
  by ||= byFirstArg;
  forUntil(until, from, step, (v) => cb(by(v), v));
}, reorderKeyed);

// Loops without `by=` whose rows keep their position (`of=` keyed by index, or a
// range with constant `from` and `step` keyed by value) never move: no `reorderKeyed`.
export const _for_of_unkeyed = /*@__PURE__*/ loop<[all: unknown[]]>(
  ([all], cb) => forOf(all, (item, i) => cb(i, item, i)),
);

export const _for_to_unkeyed = /*@__PURE__*/ loop<
  [to: number, from?: number, step?: number]
>(([to, from, step], cb) => forTo(to, from, step, (v) => cb(v, v)));

export const _for_until_unkeyed = /*@__PURE__*/ loop<
  [until: number, from?: number, step?: number]
>(([until, from, step], cb) => forUntil(until, from, step, (v) => cb(v, v)));

export function reorderKeyed(
  newScopes: BranchScope[],
  start: number,
  newEnd: number,
  parentNode: Element,
  afterReference: Node | null,
) {
  // Handle mixed new/moves
  const diffLen = newEnd - start + 1;
  const sources = new Array<number>(diffLen);
  const pred = new Array<number>(diffLen);
  const tails: number[] = [];
  let tail: number = -1;
  let lo: number;
  let hi: number;
  let mid: number;

  for (let i = diffLen; i--;) {
    sources[i] = newScopes[start + i][AccessorProp.LoopIndex] ?? -1;
  }

  for (let i = 0; i < diffLen; i++) {
    if (~sources[i]) {
      if (tail < 0 || sources[tails[tail]] < sources[i]) {
        if (~tail) pred[i] = tails[tail];
        tails[++tail] = i;
      } else {
        lo = 0;
        hi = tail;
        while (lo < hi) {
          mid = ((lo + hi) / 2) | 0;
          if (sources[tails[mid]] < sources[i]) lo = mid + 1;
          else hi = mid;
        }
        if (sources[i] < sources[tails[lo]]) {
          if (lo > 0) pred[i] = tails[lo - 1];
          tails[lo] = i;
        }
      }
    }
  }

  // Backtrack to build LIS indices (reuse tails array)
  hi = tails[tail];
  lo = tail + 1;
  while (lo-- > 0) {
    tails[lo] = hi;
    hi = pred[hi];
  }

  for (let i = diffLen; i--;) {
    if (~tail && i === tails[tail]) {
      tail--;
    } else {
      // A kept branch moves within the document, so it is parked first.
      if (~sources[i]) detachBranch(newScopes[start + i]);
      insertBranchBefore(newScopes[start + i], parentNode, afterReference);
    }

    afterReference = newScopes[start + i][AccessorProp.StartNode];
  }
}

function bySecondArg(_item: unknown, index: unknown) {
  return index;
}

function byFirstArg(name: unknown) {
  return name;
}
