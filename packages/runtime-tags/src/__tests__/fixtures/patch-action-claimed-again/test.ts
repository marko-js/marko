import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter } from "../../utils/resolve";

// A navigation without the action must not end its previous call again.
// The next call stays pending until its own page arrives.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { page: 1 },
    navigate({ page: 2 }, undefined, save),
    idle(2),
    navigate({ page: 3 }, undefined, follow),
    idle(3),
    navigate(() => ({ page: 7, slow: resolveAfter("done") }), saving, save),
    idle(7),
  ],
};

function save(document: Document) {
  document.querySelector<HTMLAnchorElement>("a.one")!.click();
}

function follow(document: Document) {
  document.querySelector<HTMLAnchorElement>("a.plain")!.click();
}

function saving(document: Document) {
  assert.equal(document.querySelector("p")!.textContent, "4|saving");
}

function idle(page: number) {
  return named(async function assertIdle(document: Document) {
    const status = document.querySelector("p")!;
    const expected = page + "|idle";
    for (let i = 100; i-- && status.textContent !== expected;) {
      await new Promise(document.defaultView!.requestAnimationFrame);
    }
    assert.equal(status.textContent, expected);
  });
}
