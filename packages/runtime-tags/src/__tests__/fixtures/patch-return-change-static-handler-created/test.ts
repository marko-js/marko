import type { TestConfig } from "../../main.test";

// A patch creates a child whose `<return>` has a static change handler, which
// arrives as a write: the page links the write patcher for it.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }, { show: false }, { show: true }],
};
