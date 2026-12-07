import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, throws } from "../../utils/resolve";

// A `@catch` whose setup throws with no `<try>` around it leaves its error uncaught, and the
// body it caught for leaves the page all the same: no handler in it runs afterwards.
export const config: TestConfig = {
  steps: [{}, throws(fail), clickInner, named(bodyGone)],
};

function fail(document: Document) {
  document.querySelector<HTMLElement>(".fail")!.click();
}

function clickInner(document: Document) {
  document.querySelector<HTMLElement>(".inner")?.click();
}

function bodyGone(document: Document) {
  assert.equal(
    document.body.dataset.handler,
    undefined,
    "a handler in the destroyed body ran",
  );
  assert.equal(document.querySelector(".inner, span"), null);
}
