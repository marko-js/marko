import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// The body's `<await>` of a server param writes its `@catch` when it rejects, though
// its content reads only the body's value: a paired render waits for the copy.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  skip_fresh_render: true,
  steps: () => [
    { promise: Promise.resolve("a"), other: Promise.resolve("o") },
    wait,
    navigate(() => ({
      promise: Promise.resolve("b"),
      other: Promise.reject(new Error("boom")),
    })),
    wait,
  ],
};
