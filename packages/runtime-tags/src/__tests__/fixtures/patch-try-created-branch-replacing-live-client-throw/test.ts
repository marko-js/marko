import type { TestConfig } from "../../main.test";

// A patch switches a live `<if>` from its `<else>` to a branch it creates, whose client state
// throws: the `@catch` replaces the whole body, the later `<if>` included, as in a client render.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
  ],
};
