import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flush, named, resolveAfter, wait } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

const effectRuns = (count: number) =>
  named(function assertEffectRuns(document: Document) {
    assert.equal(document.defaultView!.effectRuns, count);
  });

// A patch landing while the document still streams an `<await>` body marks the label changed
// through a caught try's `@catch`, then creates a `@catch` in that body once it lands: the
// `@catch`'s `<let>` and effect start from the patch's label once.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { failA: true, failB: false, label: "a", promise: resolveAfter("v", 2) },
    { failA: true, failB: true, label: "M", promise: resolveAfter("v", 2) },
    wait,
    flush,
    effectRuns(1),
    click,
    effectRuns(2),
  ],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button.q")!.click();
}
