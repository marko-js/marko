import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The `<let>` ignores a later input's promise, which never settles; the body's
// attributes and text read the value.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { label: "a", promise: Promise.resolve("a") },
    wait,
    { label: "b", promise: new Promise(never) },
    wait,
    clickSwap,
    wait,
  ],
};

function never() {}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}
