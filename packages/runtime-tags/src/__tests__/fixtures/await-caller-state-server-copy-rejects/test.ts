import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// The `<let>` keeps its initial promise, which streams into a child's `<try>`
// with `@catch`; a later input changes the label and passes a rejected promise.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { label: "a", promise: resolveAfter("a") },
    wait,
    { label: "b", promise: rejected(new Error("ignored")) },
    wait,
  ],
};

function rejected(error: Error) {
  const promise = Promise.reject(error);
  promise.catch(ignore);
  return promise;
}

function ignore() {}
