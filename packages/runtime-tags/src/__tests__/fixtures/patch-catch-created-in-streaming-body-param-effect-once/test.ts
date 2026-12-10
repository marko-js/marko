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

// A patch landing while the document still streams an `<await>` body creates a `@catch` in it
// whose effect reads a param its caller passes client state: the effect runs once.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { promise: resolveAfter("v", 2) },
    { error: new Error("x"), promise: resolveAfter("v", 2) },
    wait,
    flush,
    effectRuns(1),
    rename,
    effectRuns(2),
  ],
};

function rename(document: Document) {
  document.querySelector<HTMLButtonElement>("button.rename")!.click();
}
