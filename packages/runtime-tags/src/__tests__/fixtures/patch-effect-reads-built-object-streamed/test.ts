import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter } from "../../utils/resolve";

// An object built behind `??` in a response that streams: patching its input
// again re-runs the script, as after a response of one flush.
export const config: TestConfig = {
  patches: true,
  same_input_divergence:
    "A server-built object read whole re-runs its effect when written, as a document load would.",
  steps: () => [
    { title: "a", value: Promise.resolve("v1") },
    navigate(streamed, betweenFlushes),
  ],
};

function streamed() {
  return { title: "b", value: resolveAfter("v2") };
}

function betweenFlushes() {}
