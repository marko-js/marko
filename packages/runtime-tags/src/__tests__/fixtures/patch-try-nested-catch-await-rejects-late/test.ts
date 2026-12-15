import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter } from "../../utils/resolve";

// An inner `@catch` renders at once and its own `<await>` rejects after the flush that wrote
// the outer `<try>`'s body: the outer `@catch` takes a body whose end already streamed.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [
    { value: Promise.resolve("v1"), detail: Promise.resolve("d1") },
    navigate(() => ({
      value: Promise.reject(new Error("inner")),
      detail: rejectAfter(new Error("outer")),
    })),
  ],
};
