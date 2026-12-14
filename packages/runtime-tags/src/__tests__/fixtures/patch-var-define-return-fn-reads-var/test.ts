import type { TestConfig } from "../../main.test";

// A function that reads `<let>` state and the tag var a `<define>` returns it
// into: the patch analysis ends at that cycle.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, { label: "b" }],
};
