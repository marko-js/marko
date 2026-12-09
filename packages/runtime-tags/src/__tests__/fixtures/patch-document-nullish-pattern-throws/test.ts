import type { TestConfig } from "../../main.test";

// A document's nullish value at a pattern throws in a patch build as in a plain one.
export const config: TestConfig = {
  patches: true,
  steps: [{}],
};
