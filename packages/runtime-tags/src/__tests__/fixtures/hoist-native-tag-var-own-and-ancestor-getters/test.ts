import type { TestConfig } from "../../main.test";

// An element read in place and hoisted, both in its own section and from an
// ancestor, gets a hoist getter per section, declared in order of first read.
export const config: TestConfig = {
  steps: [{}],
};
