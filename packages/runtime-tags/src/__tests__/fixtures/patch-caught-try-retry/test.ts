import type { TestConfig } from "../../main.test";

// A second failure replaces the catch. Recreating the try restores its body.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [
    { show: true, fail: true },
    { show: true, fail: true },
    {},
    { show: true },
    { show: true, fail: true },
    { show: true, fail: true },
  ],
};
