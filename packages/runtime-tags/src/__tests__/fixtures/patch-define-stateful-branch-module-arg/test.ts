import type { TestConfig } from "../../main.test";

// A module function a `<define>` called under state is passed can't be serialized, and a patch
// has the client call it: the debug document names it, the optimized page rejects the patch.
export const config: TestConfig = {
  patches: true,
  error_html: true,
  steps: [{ label: "a" }, { label: "b" }],
};
