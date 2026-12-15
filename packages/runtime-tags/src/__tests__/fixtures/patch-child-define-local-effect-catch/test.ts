import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A `@catch` inside a child's `<define>` body whose effect reads a local the body
// derives from the child's input: a flush creates the catch from its holes.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [
    { label: "a", promise: Promise.resolve("ok") },
    navigate(() => ({
      label: "b",
      promise: Promise.reject(new Error("boom")),
    })),
    navigate(() => ({
      label: "c",
      promise: Promise.reject(new Error("boom")),
    })),
  ],
};
