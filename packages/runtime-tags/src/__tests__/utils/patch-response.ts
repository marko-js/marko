import assert from "node:assert/strict";
import { setTimeout as nextTask } from "node:timers/promises";

import * as RenderDataProp from "../../common/constants/render-data-prop";
import * as DebugRenderDataProp from "../../common/constants/render-data-prop.debug";
import { DEFAULT_RENDER_ID } from "../../common/meta";
import type { PatchResponse } from "../../dom/resume";

/** The build the harness's server names, which its pages and patches carry. */
export const patchBuild = "b";

/** A crafted patch response's parts: its `build` line (the server's by default), its `frames` (a count, or each one's
 * parts), a closing `;token`, or a `body` that is none of them (`null`: no body); `cut` ends it inside one more frame,
 * `error` errors it after, and `held` keeps it streaming after it, as a long download does. */
export type PatchResponseParts = {
  build?: string;
  frames?: number | PatchFrame[];
  token?: string;
  body?: string | null;
  cut?: true;
  error?: true;
  held?: true;
  status?: number;
  headers?: Record<string, string>;
};

/** A crafted frame, which applies an empty patch; `stop` stops the navigation from inside it, as a frame's script can. */
export type PatchFrame = { stop?: true };

/** A step applying a crafted response to the patched page as a navigation does, expecting what it reports in order:
 * `commit`, `frame n` as each frame runs, `applied` per flush from the first content on, then `end` or `fail`. */
export type PatchResponseStep = {
  patchResponse: PatchResponseParts;
  expect: string[];
  /** The page appends no script, as its CSP refuses one without the document's nonce. */
  refuseScripts?: true;
  /** Applies as a traversal's replay of a kept response, which keeps the page's token. */
  replay?: true;
  /** The caller's commit stops the response (an app canceling the URL change). */
  commit?: "stop";
  /** The caller stops the response in the task its first lines arrive, before one applies. */
  stopped?: true;
};

export function isPatchResponse(value: any): value is PatchResponseStep {
  return (
    typeof value === "object" && value !== null && "patchResponse" in value
  );
}

export async function applyPatchResponse(
  document: Document,
  step: PatchResponseStep,
  // Called as the step's `patch()` returns, which stops the page's latest response.
  onPatch?: () => void,
) {
  const page = document.defaultView as unknown as {
    patch: typeof import("@marko/runtime-tags/dom/patch").patch;
    [frameHook]?: (frame: number, stop?: 1) => void;
  };
  const navigation = new AbortController();
  const $global = { renderId: DEFAULT_RENDER_ID };
  const token = () =>
    page.patch($global, navigation.signal)[0]["x-marko-patch"];
  const before = step.replay && token();
  const [, apply] = page.patch($global, navigation.signal, step.replay);
  onPatch?.();
  const calls: string[] = [];
  page[frameHook] = (frame, stop) => {
    calls.push("frame " + frame);
    if (stop) navigation.abort();
  };
  const { head } = document;
  const append = head.appendChild;
  if (step.refuseScripts) head.appendChild = <T extends Node>(node: T) => node;
  try {
    const reported = new Promise<void>((resolve) =>
      apply(
        toResponse(step.patchResponse),
        () => {
          calls.push("commit");
          if (step.commit === "stop") navigation.abort();
        },
        () => calls.push("applied"),
        () => resolve(void calls.push("end")),
        () => resolve(void calls.push("fail")),
      ),
    );
    if (step.stopped) navigation.abort();
    // What the body lets apply does so within two tasks.
    await nextTask();
    await nextTask();
    // A stopped response reports nothing; one still streaming reports by then or never.
    if (step.patchResponse.held) navigation.abort();
    else if (!navigation.signal.aborted) await reported;
  } finally {
    head.appendChild = append;
    delete page[frameHook];
  }
  if (before) {
    // A replay of a response older than the shells the page holds keeps them.
    assert.notEqual(before, patchBuild);
    assert.equal(token(), before);
  }
  assert.deepEqual(calls, step.expect);
}

/** The lines of a patch `body` after its `build` line: a line per flush, and the closing `;token`. */
export function patchBodyLines(body: string, build = patchBuild) {
  const first = build + "\n";
  return (body.startsWith(first) ? body.slice(first.length) : body).split("\n");
}

/** Whether a patch body's `line` changes nothing on the page: shells (quoted, after the lazy modules they wait for),
 * or the closing `;token`. */
export const isUnshownLine = (line: string) =>
  /^(?:;|(?:[\w$]+,|"[^"]*",)*\[?`)/.test(line);

// The page's global each crafted frame calls as it runs.
const frameHook = "__patchResponseFrame";

// The wire format `PatchRenderState.joinFlush` writes, as `patchBodyLines` reads it: one
// expression per frame, here an empty patch after a call to the frame hook.
function toResponse({
  build = patchBuild,
  frames = [],
  token,
  body,
  cut,
  error,
  held,
  status,
  headers,
}: PatchResponseParts) {
  const parts =
    typeof frames === "number"
      ? Array.from({ length: frames }, () => ({}))
      : frames;
  const frame = ({ stop }: PatchFrame, i: number) =>
    `(${frameHook}(${i + 1}${stop ? ",1" : ""}),{})`;
  let text = body;
  if (text === undefined) {
    text = build + "\n";
    for (const [i, part] of parts.entries()) text += frame(part, i) + "\n";
    if (token !== undefined) text += ";" + token + "\n";
    if (cut) text += frame({}, parts.length);
  }
  return new Response(
    error || held
      ? new ReadableStream({
          start: (controller) =>
            controller.enqueue(new TextEncoder().encode(text!)),
          pull: (controller) => error && controller.error(new Error("cut")),
        })
      : text,
    // The patch's type, as `patchResponseHeaders` gives it, unless the step names others.
    { status, headers: headers || { "content-type": "text/javascript" } },
  );
}

// The latest response, under the debug or the optimized key.
export function lastResponse(document: Document): PatchResponse {
  const render = (document.defaultView as any).M._;
  return (
    render[DebugRenderDataProp.PatchResponse] ||
    render[RenderDataProp.PatchResponse]
  );
}
