import type { TestConfig } from "../../main.test";

// A fill's throw in a `<try>` a patch creates: the body's later entries in that flush never apply,
// so `later`'s render code (its `seen` log) and its script never run, as in a client render.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [{ show: false }, { show: true }],
};
