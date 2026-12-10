import type { TestConfig } from "../../main.test";

// Debug ids are paths: one holding `=` (this fixture's) still resolves each setup id
// the created branch's shell names, its `<await>` body's (`key=id`) included.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    { show: true, promise: Promise.resolve("b") },
  ],
};
