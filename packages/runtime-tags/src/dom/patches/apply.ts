import { type OneMany, type Opt, toArray } from "../../common/opt";
import {
  type $Global,
  AccessorPrefix,
  AccessorProp,
  type BranchScope,
  PatchKey,
  PatchResponseProp,
  RenderDataProp,
  type Scope,
} from "../../common/types";
import { abortRun, rendering, run, runRenders, startRun } from "../queue";
import {
  curRenders,
  type PatchResponse,
  type RenderData,
  _resumed,
  type SerializeContext,
} from "../resume";
import type { Signal } from "../signals";

// What a patch of each kind carries, declared beside the patcher that
// reads it.
export interface PatchValues {}
type PatchKind = PatchKey.Value;
export type Patcher<K extends PatchKind = PatchKind> = (
  scope: Scope,
  accessor: string,
  value: K extends keyof PatchValues ? PatchValues[K] : unknown,
) => void;
// The signal each fill key runs: a fill's (its `<let>`'s, or its own run) or a tag
// variable's; the last to register wins.
export const patchFills: Record<string, Signal<unknown>> = {};
export const patchers: { [K in PatchKind]?: Patcher<K> } = {};
// The patchers of a setup envelope (`PatchKey.Setup`), which applies only to a
// scope its flush created.
export const setupPatchers: typeof patchers = {};
// Installed where a template renders a `<form>` (`patches/form-reset`); declared
// ahead of every read, so a bundle without it drops all it gates, in any chunk.
let resetForm: ((form: HTMLFormElement) => void) | undefined;
export const installFormReset = (reset: NonNullable<typeof resetForm>) =>
  (resetForm = reset);
// Structural patchers recurse back through here, so no scope is addressed by
// id. Debug entry keys are `PatchKind:…`, optimized ones a single character.
export const patchScope = <P extends Scope | 0 | undefined>(
  patch: P,
  live: Scope,
  kinds = patchers,
) => {
  // A flush patching the `<await>` body that held the submitted form (`holdReset`)
  // applies that form's content.
  if (
    resetForm &&
    renderData[RenderDataProp.PatchResponse]![PatchResponseProp.Held] === live
  ) {
    renderData[RenderDataProp.PatchResponse]![PatchResponseProp.Held] = 0;
  }
  for (const key in patch) {
    if (MARKO_DEBUG) {
      const kind = key.slice(0, key.indexOf(":") + 1);
      if (!kinds[kind as PatchKind]) {
        throw new Error(
          `No patcher applies "${key}": the live page has no "${kind}" feature.`,
        );
      }
      (kinds[kind as PatchKind] as Patcher)(
        live,
        key.slice(kind.length),
        (patch as Scope)[key],
      );
    } else {
      (kinds[key[0] as PatchKind] as Patcher)(
        live,
        key.slice(1),
        (patch as Scope)[key],
      );
    }
  }
};
// The render a flush is applying against (set by `runFlush`); its response
// marks a change, which counts for all of that response's flushes.
export let renderData!: RenderData;
// Set while a patch applies to a tree a shell's walk just created: created
// scopes met then have no renderer to set them up (see `PatchKey.Setup`).
export let creating = 0;
export function withCreating<A, B>(fn: (a: A, b: B) => unknown, a?: A, b?: B) {
  creating++;
  try {
    fn(a!, b!);
  } finally {
    creating--;
  }
}

// Installed by `patches/ready`: every flush passes it, so a flush naming lazy
// modules (and every later one of its response) waits for them.
let waitFlush:
  | ((
      response: PatchResponse,
      flush: string,
      apply: ApplyFlush,
      done: FlushDone,
    ) => void)
  | undefined;

// Installed with a patch build's `<action>` and `<draft>` (`patches/action`): a patch
// claims the acts its dispatch opened, which end with it, and its flushes render theirs.
let claimActs: typeof import("../action").claimActs | undefined;
let renderClaimed: undefined | (() => void);
export function installActs(
  claim: NonNullable<typeof claimActs>,
  render: NonNullable<typeof renderClaimed>,
) {
  claimActs = claim;
  renderClaimed = render;
}

// A pending `<await>` body holding the submitted form holds its reset until a
// flush patches that body (`patchScope`), as a document's stream brings it then.
export function holdReset(scope: Scope, accessor: string) {
  if (resetForm) {
    const body = scope[AccessorPrefix.BranchScopes + accessor] as BranchScope;
    // The form is in the body's tree and at or after its start node (neither 1 nor 2),
    // and not after its end node (4); a detached body's start and end share one tree.
    if (
      body &&
      renderData[RenderDataProp.PatchResponse]![PatchResponseProp.Form] &&
      body[AccessorProp.StartNode].compareDocumentPosition(
        renderData[RenderDataProp.PatchResponse]![PatchResponseProp.Form],
      ) %
        4 <
        1 &&
      body[AccessorProp.EndNode].compareDocumentPosition(
        renderData[RenderDataProp.PatchResponse]![PatchResponseProp.Form],
      ) ^ 4
    )
      renderData[RenderDataProp.PatchResponse]![PatchResponseProp.Held] = body;
  }
}
// A flush's shells (`id;walks;template` strings), a line ahead of its tree,
// registered by the patch feature that understands them.
let onPatchShell: ((entry: string) => void) | undefined;
export const installPatchShells = (handler: NonNullable<typeof onPatchShell>) =>
  (onPatchShell = handler);
/** Whether a flush applied: truthy when it did. */
export type Applied = 0 | 1;
/** A flush's outcome, reported once: at its first failure, else when it and
 * everything it left waiting (a module, a streaming body) applied. */
export type FlushDone = (applied: Applied) => void;
type ApplyFlush = (flush: string, done: FlushDone) => void;
// The flush being applied: a wait it starts reports through the flush's done.
export let flushWait: () => (applied: unknown) => void;

// A scope's link from its parent: a child accessor, or a loop item's index.
export type PatchHop = string | [accessor: string, index: number];

// `_(path, id, content or locals?)` in a flush: a registration bound to the
// scope `path` reaches from the page root, resolved by `patches/bind`.
let bindRef:
  | ((
      root: Scope,
      path: PatchHop[],
      id: string,
      bound?: 1 | Scope,
      locals?: Scope,
    ) => unknown)
  | undefined;
export function installBindRef(resolve: NonNullable<typeof bindRef>) {
  bindRef = resolve;
}
// Runs `resolve` behind the entries waiting on the streaming body that holds
// `scope` (`patches/await`): a reference into that body finds its scope then.
export let bindRefWait:
  | ((scope: Scope, resolve: (_?: never) => void, behind: 1) => undefined)
  | undefined;
export function installBindRefWait(wait: NonNullable<typeof bindRefWait>) {
  bindRefWait = wait;
}

// A loop's live item at the index its response rendered it at, for that response's
// applied entries; a stopped response's walk may land elsewhere, but nothing holds it.
export function getLoopItem(
  scope: Scope,
  accessor: string,
  index: number,
): Scope | undefined {
  return toArray<Scope>(
    scope[AccessorPrefix.BranchScopes + accessor] as Opt<Scope>,
  )[index];
}

/** The live page's `$global`, which names its render. */
export type PatchGlobal = { renderId: string };

/** The page's side of `template.patch`, for a same-origin request's response.
 * @experimental The patch protocol may change in a minor release. */
export function patch(
  $global: PatchGlobal,
  signal: AbortSignal,
  replay?: unknown,
) {
  if (MARKO_DEBUG && signal.aborted) {
    throw new Error(
      "A patch was started with an aborted signal: start it before its navigation stops.",
    );
  }
  let reader: ReadableStreamDefaultReader<Uint8Array> | 0 | undefined;
  const render = curRenders[$global.renderId];
  // The acts its navigation's dispatch started, which end with it.
  const endActs = claimActs?.();
  // The signal, a failure or the next `patch()` stops the response at once:
  // it stops reading, nothing it left waiting applies or reports, and its acts end.
  const stop = (_?: Event) => {
    endActs?.(0);
    if (patchResponse[PatchResponseProp.Stop]) {
      patchResponse.length = 0;
      // A body the fetch's own abort or a network error ended rejects this.
      reader && reader.cancel().catch((_) => 0);
    }
  };
  // A submit's navigation resets the form it submitted after the flush that
  // applied that form's content: the router calls `patch()` in the submit's dispatch.
  const started = resetForm && window.event;
  // The response's token, which its change marks hold: live while it holds its
  // stop, which it drops as it stops, so a mark keeps nothing of it alive.
  const patchResponse: PatchResponse = [stop];
  render[RenderDataProp.PatchResponse]?.[PatchResponseProp.Stop]?.();
  render[RenderDataProp.PatchResponse] = patchResponse;
  signal.addEventListener("abort", stop);
  if (started?.type == "submit") {
    patchResponse[PatchResponseProp.Form] = started.target as HTMLFormElement;
  }
  return [
    // The build the document named, then the render's token once a response
    // issued one (none before: the server reads it as holding nothing).
    {
      "x-marko-patch":
        render[RenderDataProp.PatchBuild] +
        (render[RenderDataProp.HeldShells] || ";"),
    },
    // Applies the response's lines as they stream in, until it ends, fails
    // or stops.
    async (
      response: Response,
      onCommit: () => undefined,
      onApplied: () => void,
      onEnd: () => void,
      onFail: () => void,
    ) => {
      if (endActs) {
        const end = onEnd;
        onEnd = (_?: never) => {
          endActs(1);
          end();
        };
      }
      // Count the body itself until it ends, alongside each pending flush.
      let waiting = 1;
      const root = render[RenderDataProp.PatchRoot]!;
      let commit: (() => undefined) | undefined = onCommit;
      // Indexed as the server counts trees, so a later flush can reference an
      // earlier one's; with an id, `data` is the path to a bound registration.
      const trees: unknown[] = [];
      const responseCtx = ((
        data: number | PatchHop[],
        id?: string,
        bound?: 1 | Scope,
        locals?: Scope,
      ) =>
        id
          ? bindRef!(root, data as PatchHop[], id, bound, locals)
          : trees[data as number]) as SerializeContext;
      // The caller commits once, before the first line; a response it stops as it
      // commits (an app canceling the URL change) applies none.
      const committed = (then: () => void) => {
        commit &&= commit();
        patchResponse[PatchResponseProp.Stop] && then();
      };
      const apply: ApplyFlush = (flush, done) =>
        committed((waits = 1) => {
          // A response whose shells changed what the page holds ends with `;` and its
          // token, which the next request sends; a replayed (kept) response's is older.
          if (flush[0] === ";") {
            if (!replay) render[RenderDataProp.HeldShells] = flush;
            return done(1);
          }
          // Reports once: at the first failure, else when the last wait applies.
          const settle = (applied: unknown) =>
            waits && (applied ? --waits || done(1) : done((waits = 0)));
          // Update the live globals unless the page installed its own signals.
          patchers[PatchKey.Global] ||= assignGlobals;
          flushWait = (_?: never) => (waits++, settle);
          renderClaimed?.();
          settle(
            // Keep the script local to the callback. A pending await can retain settle.
            runFlush(
              render,
              (
                script = document.createElement(
                  "script",
                ) as HTMLScriptElement & {
                  f?: (ctx: SerializeContext) => OneMany<string | Scope>;
                },
              ) => {
                // Run trusted resume data from the document's server with its nonce.
                script.nonce =
                  (root[AccessorProp.Global] as $Global).cspNonce || "";
                // `$`, the serializer's `undefined`, is the parameter left unpassed.
                script.text = "document.currentScript.f=(_,$)=>(" + flush + ")";
                document.head.appendChild(script).remove();
                if (MARKO_DEBUG && !script.f && !warnedRefusedFlush) {
                  warnedRefusedFlush = true;
                  console.warn(
                    `A patch flush's script did not run. If this page's Content Security Policy blocked it, its script-src must allow the document's nonce, $global.cspNonce (${JSON.stringify(script.nonce)}).`,
                  );
                }
                // `[...shells]` or a tree; a flush the page's CSP refused has no
                // thunk, so this throws and the flush rejects.
                for (const item of toArray(script.f!(responseCtx))) {
                  if (typeof item === "string") {
                    onPatchShell!(item);
                  } else {
                    trees.push(item);
                    // The first tree applies the main stream's content.
                    if (resetForm) patchResponse[PatchResponseProp.Held] ??= 0;
                    patchScope(item, root);
                  }
                }
              },
            ),
          );
        });
      responseCtx._ = _resumed;

      // The body opens with its server's build: anything else (another build's
      // patch or refusal, a document) is a document the caller loads.
      let build: string | 0 = render[RenderDataProp.PatchBuild]!;
      // The flush read so far: each chunk is searched once, and a flush
      // spanning chunks joins at its newline.
      let partial = "";
      const fail = (why?: string) => {
        if (patchResponse[PatchResponseProp.Stop]) {
          if (MARKO_DEBUG) console.warn(`A patch rejected: ${why}.`);
          stop();
          onFail();
        }
      };
      // Each flush reports once it (and anything it waited on) applied; the end
      // once the body ended and every flush applied.
      const done: FlushDone = (applied) =>
        applied
          ? patchResponse[PatchResponseProp.Stop] &&
            (onApplied(), --waiting || onEnd())
          : MARKO_DEBUG
            ? fail("a flush did not apply")
            : fail();
      const why = (_?: never) =>
        build
          ? response.status === 412
            ? "the server runs another build than this page's"
            : "the response is not a patch of this page's build"
          : "the stream was cut short";
      const decoder = new TextDecoder();
      try {
        // Only script applies, checked before the body downloads: another type opening
        // with the build line (a user's upload a route serves, say) is no patch.
        if (
          !/^\w+\/javascript\b/i.test(response.headers.get("content-type")!)
        ) {
          throw 0;
        }
        reader = response.body!.getReader();
        for (let read; !(read = await reader.read()).done;) {
          const text = decoder.decode(read.value, { stream: true });
          let start = 0;
          let at;
          while (
            patchResponse[PatchResponseProp.Stop] &&
            ~(at = text.indexOf("\n", start))
          ) {
            const line = partial + text.slice(start, at);
            if (!build) {
              waiting++;
              if (waitFlush) waitFlush(patchResponse, line, apply, done);
              else apply(line, done);
            } else if (line === build) {
              build = 0;
            } else throw 0;
            partial = "";
            start = at + 1;
          }
          partial += text.slice(start);
        }
      } catch {
        MARKO_DEBUG ? fail(why()) : fail();
      }
      reader = 0;
      if (patchResponse[PatchResponseProp.Stop]) {
        // The server ends each flush with a newline: a remainder was cut short.
        if (build || partial + decoder.decode()) {
          MARKO_DEBUG ? fail(why()) : fail();
        } else if (!--waiting) {
          // A response with no flush to apply still commits, once.
          committed(onEnd);
          // A form no flush reset (none came, or none applied its content) resets as
          // the response ends; one its commit stopped holds no form.
          if (resetForm && patchResponse[PatchResponseProp.Form])
            resetForm(patchResponse[PatchResponseProp.Form]);
        }
      }
    },
  ] as const;
}

let warnedRefusedFlush = false;

let boundGlobals: 1 | undefined;
export function trackBoundGlobals() {
  boundGlobals = 1;
}

export function assignGlobals(
  live: Scope,
  _key: string,
  value: Record<string, unknown>,
) {
  // A lazy module can revive a document function after a patch changed its globals.
  if (waitFlush || boundGlobals) {
    // Close the previous snapshot with the live values a client may have edited.
    if (renderData[RenderDataProp.Globals])
      for (const key in value)
        renderData[RenderDataProp.Globals][1][key] =
          live[AccessorProp.Global][key];
    renderData[RenderDataProp.Globals] = [
      renderData[RenderDataProp.Globals]?.[0] ||
        Object.assign({}, live[AccessorProp.Global]),
      Object.assign({}, renderData[RenderDataProp.Globals]?.[1], value),
    ];
  }
  Object.assign(live[AccessorProp.Global], value);
}

// Whether a write this flush made changed what an entry depends on: its reads,
// space-separated accessors, each behind a `^` per owner up as a bind's id is.
export function readChanged(
  scope: Scope,
  reads: string,
  response: PatchResponse | undefined,
) {
  for (let end = reads.length, start; ~end; end = start) {
    let owner = scope;
    let i = (start = reads.lastIndexOf(" ", end - 1));
    while (reads[++i] === "^") owner = owner[AccessorProp.Owner]!;
    if (owner[AccessorPrefix.PatchChanged + reads.slice(i, end)] === response) {
      return 1;
    }
  }
}

export function installWaitFlush(hold: NonNullable<typeof waitFlush>) {
  waitFlush = hold;
}

// Applies data a flush left waiting on a streaming body, the waits it starts
// counted by that flush's `wait` (its `flushWait`).
export function applyInFlush(
  wait: typeof flushWait,
  render: RenderData,
  apply: () => undefined,
) {
  flushWait = wait;
  return runFlush(render, apply);
}

// Applies a flush (a response's line, or its data left waiting on a module or a
// streaming body) as its own run: a scope with that run's `Gen` is the flush's.
function runFlush(render: RenderData, apply: () => undefined): Applied {
  if (MARKO_DEBUG && rendering) {
    throw new Error(
      "A patch flush applied inside a render instead of its own run.",
    );
  }
  let rendered: unknown;
  try {
    renderData = render;
    // Entries apply as a render does: a live `<let>` keeps its value, and a
    // created one takes its fill.
    startRun();
    apply();
    runRenders();
    // A render failure rejects the flush. After the heap drains, even an
    // effect queued by an earlier await reports its error to the app.
    rendered = 1;
    run();
  } catch (error) {
    if (!rendered) {
      // The flush did not apply faithfully, so the caller navigates.
      if (MARKO_DEBUG) console.error(error);
      abortRun();
      return 0;
    }
    // An effect's error after every render is the app's, as on any client render.
    queueMicrotask((_?: never) => {
      throw error;
    });
  } finally {
    // A detached render can take its scopes and outstanding waits with it.
    renderData = flushWait = undefined!;
  }
  // The submitted form resets once a flush applied the content holding it.
  if (resetForm) {
    if (
      render[RenderDataProp.PatchResponse]![PatchResponseProp.Form] &&
      render[RenderDataProp.PatchResponse]![PatchResponseProp.Held] === 0
    ) {
      resetForm(render[RenderDataProp.PatchResponse]![PatchResponseProp.Form]);
      render[RenderDataProp.PatchResponse]![PatchResponseProp.Form] = 0;
    }
  }
  return 1;
}

// A patch template's read from outside `input` and `$global` that differs between renders,
// which a patch takes as unchanged. Kept here: importing common/errors reorders pages' modules.
export function unchangedReadError(change: string, read: string) {
  return new Error(
    `A patch ${change}: ${read} differs from the page's render, but a patch takes it as unchanged, since it comes from outside \`input\` and \`$global\` (a server global, a module variable or a call, read here or passed in by a caller). Pass a value that differs between renders through \`input\` or \`$global\`.`,
  );
}
