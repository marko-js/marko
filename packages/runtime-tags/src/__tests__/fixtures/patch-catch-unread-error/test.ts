import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A `@catch` that never reads its error: the patch ships none.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { promise: Promise.resolve("ok") },
    navigate(() => ({
      promise: Promise.reject(new Error("secret db password in message")),
    })),
  ],
};
