import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, throws } from "../../utils/resolve";

function click(selector: string) {
  return async (document: Document) => {
    document.querySelector<HTMLElement>(selector)!.click();
    await new Promise(document.defaultView!.requestAnimationFrame);
    await new Promise(document.defaultView!.requestAnimationFrame);
    await new Promise(setImmediate);
  };
}

// After a handler throws, a later prevented link must still undo its own draft.
export const config: TestConfig = {
  patches: true,
  // Only the patch build groups a link's handlers in a navigation.
  skip_csr: true,
  steps: [
    { page: 1 },
    throws(click("a.bad")),
    click("button"),
    click("a.stay"),
    named(function undone(document: Document) {
      assert.equal(document.querySelector("p")!.textContent, "1");
    }),
  ],
};
