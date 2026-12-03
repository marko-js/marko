import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A child's `<try>` holds an `<await>` of the caller's `<let>`, beside another
// `<await>` on the page.
export const config: TestConfig = {
  // A client render starts its awaits pending; the document streams them.
  equivalent: false,
  steps: () => [
    { label: "a", promise: Promise.resolve("a"), other: Promise.resolve("o1") },
    wait,
    { label: "b", promise: Promise.resolve("b"), other: Promise.resolve("o2") },
    wait,
  ],
};
