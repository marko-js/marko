import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The `<let>` keeps its initial promise; a later input's rejecting promise for
// the `<await>` in its body renders that `<try>`'s `@catch`.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { promise: Promise.resolve("a"), other: Promise.resolve("o") },
    wait,
    { promise: Promise.resolve("b"), other: rejected(new Error("boom")) },
    wait,
  ],
};

function rejected(error: Error) {
  const promise = Promise.reject(error);
  promise.catch(ignore);
  return promise;
}

function ignore() {}
