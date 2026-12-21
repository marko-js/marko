import type { TestConfig } from "../../main.test";

// A child a patch creates passes content from its own `<define>` body to another:
// the call at the child's root is created with it, so the content's shell ships.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }],
};
