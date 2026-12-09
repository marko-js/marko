import type { TestConfig } from "../../main.test";

// A patch creates a branch holding a `<try>` whose body writes nothing: the
// branch's shell builds it, and its entry still ships, marking its `@catch`.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }],
};
