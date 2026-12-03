import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The body reads the value and a param in one expression, which later inputs
// change.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { label: "a", promise: Promise.resolve("a") },
    wait,
    { label: "b", promise: Promise.resolve("b") },
    wait,
    { label: "c", promise: Promise.resolve("c") },
    wait,
  ],
};
