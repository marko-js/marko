import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// `@catch` content on an interactive page renders client-side when the
// rejection flush lands: its server read delivers as a fill, so the title
// is the rejecting patch's, not the initial render's.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [
    { title: "first", promise: Promise.resolve("ok") },
    navigate(() => ({
      title: "second",
      promise: Promise.reject(new Error("boom")),
    })),
  ],
};
