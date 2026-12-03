import type { TestConfig } from "../../main.test";

// A `<try>` in an `<if>` catches a throw from a `<const>`'s value.
export const config: TestConfig = {
  steps: [{ show: true, fail: true }],
};
