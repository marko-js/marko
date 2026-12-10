import type { TestConfig } from "../../main.test";

// The same beside a filled `<let>` the `<return>` returns: its write patcher must not
// depend on the `<let>`'s.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }, { show: false }, { show: true }],
};
