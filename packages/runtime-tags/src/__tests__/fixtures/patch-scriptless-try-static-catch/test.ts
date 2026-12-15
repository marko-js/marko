import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A static `@catch` on a scriptless page registers like any catch; the
// rejection flush names it by id.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [
    { promise: Promise.resolve("hi") },
    navigate(() => ({ promise: Promise.reject(new Error("boom")) })),
  ],
};
