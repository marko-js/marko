import type { TestConfig } from "../../main.test";

// A module function passed as an argument to a `<define>` called under state can't be serialized:
// the debug document names it, the optimized page rejects the patch that needs it.
export const config: TestConfig = {
  patches: true,
  error_html: true,
  steps: [{ label: "a" }, { label: "b" }],
};
