import type { TestConfig } from "../../main.test";

// A created child's `<const>` over its input a script reads arrives with it. The script logs
// each run and the length of the array it pushes to.
export const config: TestConfig = {
  patches: true,
  same_input_divergence:
    "A patch writes the child's `<const>` array anew, so patching the same input re-runs its script, which a client update leaves alone.",
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
  ],
};
