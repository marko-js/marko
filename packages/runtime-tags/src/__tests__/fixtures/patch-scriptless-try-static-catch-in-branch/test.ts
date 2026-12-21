import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A static `@catch` inside a scriptless branch: the branch's shell building the
// try names it by id.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: () => [
    { show: false },
    { show: true, promise: Promise.resolve("hi") },
    navigate(() => ({
      show: true,
      promise: Promise.reject(new Error("boom")),
    })),
  ],
};
