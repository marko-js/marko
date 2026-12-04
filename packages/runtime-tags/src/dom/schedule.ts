import { run } from "./queue";
let runTask: undefined | (() => void);
// 2 while the microtask flush is queued, then 1 until the trailing flush runs.
let isScheduled: undefined | 0 | 1 | 2;
let channel: MessageChannel | undefined;
// Both flushes once acts wrap them (`wrapFlush`).
let wrapped: undefined | (() => void);

export function schedule() {
  if (!isScheduled) {
    if (MARKO_DEBUG) {
      if ((console as any).createTask) {
        const task = (console as any).createTask("queue");
        runTask = (_?: never) => task.run(run);
      } else {
        runTask = run;
      }
    }

    isScheduled = 2;
    queueMicrotask(wrapped || flush);
  }
}

// Runs queued work in a microtask, then again in the task the channel posts
// after the next frame, which ends the schedule.
function flush() {
  // Won't fix: rAF gating means hidden documents (background tab, display:none
  // iframe) batch renders/effects until visible; hidden-time work shouldn't use render state.
  if (--isScheduled!) requestAnimationFrame(triggerMacroTask);

  if (MARKO_DEBUG) {
    const run = runTask!;
    if (!isScheduled) runTask = undefined;
    run();
  } else {
    run();
  }
}

// A wrapper runs a flush with `flush`, or moves it to a frame that calls
// `flushInFrame`, whose trailing flush then waits for that frame's paint.
export function wrapFlush(
  wrap: (flush: () => void, flushInFrame: () => void) => () => void,
) {
  wrapped = wrap(flush, flushInFrame);
  if (channel) channel.port1.onmessage = wrapped;
}

function flushInFrame() {
  isScheduled = 1;
  triggerMacroTask();
  if (MARKO_DEBUG) {
    runTask!();
  } else {
    run();
  }
}

// Assumes a host MessageChannel (every browser has one); isScheduled only
// resets in its handler, so hosts lacking it must polyfill (see create-browser).
function triggerMacroTask() {
  if (!channel) {
    channel = new MessageChannel();
    channel.port1.onmessage = wrapped || flush;
  }
  channel.port2.postMessage(0);
}
