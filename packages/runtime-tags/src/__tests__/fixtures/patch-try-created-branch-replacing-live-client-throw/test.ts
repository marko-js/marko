import type { TestConfig } from "../../main.test";

// A patch switches a live `<if>` from its `<else>` to a branch it creates, whose client state
// throws: the `@catch` replaces the whole body, the later `<if>` included, as in a client render.
export const config: TestConfig = {
  same_input_divergence:
    "Restoring the body after a client throw needs a document load.",
  patches: true,
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
  ],
};
