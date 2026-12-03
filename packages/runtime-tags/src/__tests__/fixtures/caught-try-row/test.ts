import type { TestConfig } from "../../main.test";

// A `<try>` in a keyed loop row catches a throw from the row's text.
export const config: TestConfig = {
  steps: [{ rows: [{ key: 1, fail: true }] }],
};
