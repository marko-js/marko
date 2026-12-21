import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A `@catch` that never reads its error: the patch ships none.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [
    { promise: Promise.resolve("ok") },
    navigate(() => ({
      promise: Promise.reject(new Error("secret db password in message")),
    })),
  ],
};
