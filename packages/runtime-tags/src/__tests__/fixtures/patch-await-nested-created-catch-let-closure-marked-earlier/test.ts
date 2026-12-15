import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, resolveAfter, wait } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

const effectRuns = (count: number) =>
  named(function assertEffectRuns(document: Document) {
    assert.equal(document.defaultView!.effectRuns, count);
  });

// A caught try's `@catch` marks the label changed; a later patch creates nested `<await>`s, each
// body by a later flush, the inner holding a caught try: its `@catch`'s effect starts once.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: () => [
    { failA: true, show: false, label: "a" },
    { failA: true, show: false, label: "L" },
    {
      failA: true,
      show: true,
      label: "M",
      outer: resolveAfter("x", 2),
      inner: resolveAfter("y", 3),
    },
    wait,
    effectRuns(1),
    click,
    effectRuns(2),
  ],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button.q")!.click();
}
