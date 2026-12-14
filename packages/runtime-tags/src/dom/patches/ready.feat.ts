import { PatchResponseProp } from "../../common/types";
import { run } from "../queue";
import { installReady, type PatchResponse } from "../resume";
import { type FlushDone, installWaitFlush } from "./apply";
import { isLoaded, startLoad } from "./load";

// Module evaluation is the enablement: a patch page's entry imports it once a
// template it reaches has a lazy load import.
installWaitFlush(waitFlush);
installReady(applyWaitingFlushes, recordFailed);

// The responses with a flush waiting. Each holds its own on its token, which stopping
// empties, so a stopped one here has none.
const waiters = new Set<PatchResponse>();

// A flush led by ids (`_a,_b,{…}`) names the lazy modules its response first
// needs there; it applies once they are resident and every earlier flush has.
function waitFlush(
  response: PatchResponse,
  ledFlush: string,
  apply: NonNullable<PatchResponse[typeof PatchResponseProp.Apply]>,
  done: FlushDone,
) {
  const readyIds: string[] = [];
  // Its leading elements, up to its shells or tree (no other flush starts like one):
  // template ids, each a ready id without its `_`, or in debug the ids' strings.
  let start = 0;
  for (
    let end;
    MARKO_DEBUG
      ? ledFlush[start] === '"' && ~(end = ledFlush.indexOf('",', start))
      : /[\w$]/.test(ledFlush[start]) && ~(end = ledFlush.indexOf(",", start));
  ) {
    readyIds.push(
      MARKO_DEBUG
        ? ledFlush.slice(start + 1, end)
        : "_" + ledFlush.slice(start, end),
    );
    start = end! + (MARKO_DEBUG ? 2 : 1);
  }
  // A lazy tag whose module died at page load stays inert: a flush naming
  // it could never apply, so it rejects (the caller navigates).
  for (const readyId of readyIds) {
    if (failed.has(readyId)) return done(0);
  }
  // It joins its response's waiting flushes, unevaluated (as a ready channel's thunk
  // is), on the token: a response that stops empties it, so none of them applies.
  response[PatchResponseProp.Apply] = apply;
  response[PatchResponseProp.Done] = done;
  (response[PatchResponseProp.Waiting] ||= []).push([
    readyIds,
    ledFlush.slice(start),
  ]);
  waiters.add(response);
  for (const readyId of readyIds) {
    startLoad(readyId, applyWaitingFlushes, rejectWaitingFlushes);
  }
  applyWaiting(response);
}

// Applies a response's waiting flushes, oldest first, while their modules are
// resident; one left with none waits no more.
function applyWaiting(response: PatchResponse) {
  // The token is read each time: a flush that fails stops its response, emptying it.
  while (response[PatchResponseProp.Waiting]?.[0]?.[0].every(isLoaded)) {
    response[PatchResponseProp.Apply]!(
      response[PatchResponseProp.Waiting].shift()![1],
      response[PatchResponseProp.Done]!,
    );
  }
  if (!response[PatchResponseProp.Waiting]?.length) {
    // Drop the callbacks that hold the trees. Reuse the empty queue on the next line.
    response.length &&= PatchResponseProp.Apply;
    waiters.delete(response);
  }
}

// A module landing runs the work already queued (resume's catch-up renders) as its own run, its
// errors the app's, then applies the flushes it unblocks.
function applyWaitingFlushes() {
  try {
    run();
  } catch (error) {
    queueMicrotask((_?: never) => {
      throw error;
    });
  }
  waiters.forEach(applyWaiting);
}

// A module dead at page load can never make its server content whole: later
// flushes naming it reject too.
const failed = new Set<string>();
// Only a load entry's import of the module rejecting reports here; a patch imports the
// same URL, so a module already resident never fails (no ready check needed).
function recordFailed(readyId: string) {
  failed.add(readyId);
  rejectWaitingFlushes(readyId);
}

// A response with a flush waiting on a module that failed to load rejects (its
// caller navigates).
function rejectWaitingFlushes(readyId: string) {
  for (const response of waiters) {
    if (
      response[PatchResponseProp.Waiting]?.some((waitingFlush) =>
        waitingFlush[0].includes(readyId),
      )
    ) {
      response[PatchResponseProp.Done]!(0);
    }
    if (!response.length) waiters.delete(response);
  }
}
