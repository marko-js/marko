import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { flush, named, resolveAfter, wait } from "../../utils/resolve";

// A click sets the `<let>`'s promise while the server's `<await>` body still
// streams; once the body lands it shows the click's value.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { label: "a", promise: resolveAfter(2) },
    clickSwap,
    wait,
    { label: "b", promise: resolveAfter(2) },
    wait,
    flush,
    wait,
    named(assertClientResult),
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

function assertClientResult(document: Document) {
  assert.match(document.querySelector("p")!.textContent!, /:client$/);
}
