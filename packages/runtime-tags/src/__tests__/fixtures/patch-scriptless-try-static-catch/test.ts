import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A static `@catch` on a scriptless page registers like any catch; the
// rejection flush names it by id.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: () => [
    { promise: Promise.resolve("hi") },
    navigate(() => ({ promise: Promise.reject(new Error("boom")) })),
  ],
};
