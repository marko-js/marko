import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A scriptless page's `<try>` inside a branch: the branch shell holds the
// try's markers and builds the try, naming its `@catch` by id.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [
    { show: false },
    { show: true, promise: Promise.resolve("hi") },
    navigate(() => ({
      show: true,
      promise: Promise.reject(new Error("boom")),
    })),
  ],
};
