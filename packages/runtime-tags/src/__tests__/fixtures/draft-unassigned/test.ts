import type { TestConfig } from "../../main.test";

// A draft nothing assigns shows each value, as a `<const>` does.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ x: "one" }, { x: "two" }],
};
