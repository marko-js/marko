import assert from "node:assert";

import type { TestConfig } from "../../main.test";

// Each act's click starts no navigation of this document, so the act ends with its
// update's render: `pending` renders and returns to `idle` within that frame, until the last.
async function click(
  document: Document,
  text: string,
  init?: MouseEventInit,
  type = "click",
) {
  const window = document.defaultView!;
  [...document.querySelectorAll("a, button")]
    .find((el) => el.textContent === text)!
    .dispatchEvent(
      new window.MouseEvent(type, { bubbles: true, cancelable: true, ...init }),
    );
  await new Promise(window.requestAnimationFrame);
  // Its end rendered in a microtask of the frame's task, before the trailing flush.
  await Promise.resolve();
  if (text !== "navigates") {
    assert.equal(document.querySelector("p")!.textContent, "idle");
  }
}

export const config: TestConfig = {
  steps: [
    {},
    (document: Document) => click(document, "button"),
    (document: Document) => click(document, "modified", { ctrlKey: true }),
    (document: Document) => click(document, "keydown", {}, "keydown"),
    (document: Document) => click(document, "blank"),
    (document: Document) => click(document, "download"),
    (document: Document) => click(document, "mailto"),
    (document: Document) => click(document, "fragment"),
    (document: Document) => click(document, "prevented"),
    (document: Document) => click(document, "dialog"),
    (document: Document) => click(document, "navigates"),
  ],
};
