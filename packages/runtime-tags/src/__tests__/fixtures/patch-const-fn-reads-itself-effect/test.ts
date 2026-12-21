import type { TestConfig } from "../../main.test";

// A `<const>` function reads itself (a lazy read: its own expression computes it), which is no
// dependency: a patch writes it in `_scope`'s place, and only `input.step` makes the function anew.
export const config: TestConfig = {
  patches: true,
  // The log is client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [{ step: 1 }, { step: 2 }, { step: 2 }],
};
