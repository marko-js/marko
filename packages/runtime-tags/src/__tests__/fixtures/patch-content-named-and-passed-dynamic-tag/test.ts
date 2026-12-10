import type { TestConfig } from "../../main.test";

// Content a dynamic tag takes as input and another one names: only the input
// makes it a client branch, so a patch writes no closure value for the name.
export const config: TestConfig = {
  patches: true,
  steps: [
    { wrap: true, named: true, label: "a", tag: "span" },
    { wrap: false, named: true, label: "b", tag: "span" },
    { wrap: false, named: true, label: "c", tag: "span" },
  ],
};
