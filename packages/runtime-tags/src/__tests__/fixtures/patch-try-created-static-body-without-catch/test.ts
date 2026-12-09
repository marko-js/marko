import type { TestConfig } from "../../main.test";

// A patch creates a branch holding a `<try>` with no `@catch` whose body writes
// nothing: no entry ships for the try, and the branch's shell builds it.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }],
};
