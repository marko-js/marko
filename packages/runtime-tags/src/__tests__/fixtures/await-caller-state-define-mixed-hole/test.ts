import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A `<define>` body's `<await>` reads the value and the body's own param in one
// expression, which a later input changes.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { label: "a", promise: Promise.resolve("a") },
    wait,
    { label: "b", promise: Promise.resolve("b") },
    wait,
  ],
};
