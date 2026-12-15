import assert from "node:assert";

import type { TestConfig } from "../../main.test";

function click(selector: string) {
  return async (document: Document) => {
    document.querySelector<HTMLElement>(selector)!.click();
    await new Promise(document.defaultView!.requestAnimationFrame);
    // Its end rendered in a microtask of the frame's task, before the trailing flush.
    await Promise.resolve();
    assert.equal(document.querySelector("p")!.textContent, "idle");
  };
}

// No patch claims the link click's or submit's dispatch, so each act ends with its
// update's render: `pending` renders and returns to `idle` within that frame.
export const config: TestConfig = {
  steps: [{}, click("a"), click("button")],
};
