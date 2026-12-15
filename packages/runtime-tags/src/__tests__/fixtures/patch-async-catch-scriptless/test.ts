import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A dynamic `@catch` on a scriptless page: the page links the module that
// registers it, so the rejection flush fills the catch the client renders.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { promise: Promise.resolve("ok") },
    navigate(() => ({ promise: Promise.reject(new Error("boom")) })),
  ],
};
