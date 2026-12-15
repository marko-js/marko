import type { TestConfig } from "../../main.test";

// A second failure replaces the catch. Recreating the try restores its body.
export const config: TestConfig = {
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
