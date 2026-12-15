import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};
const shows = (out: string) =>
  named(function assertShown(document: Document) {
    assert.equal(document.getElementById("out")!.textContent, out);
  });

// A dynamic tag whose name the template cannot know takes a `<const>`'s function that reads only a
// `<let>` as a handler: no patch binds it, so the page links no bound function record.
export const config: TestConfig = {
  patches: true,
  // The count is client state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { tag: "button", title: "a" },
    { tag: "button", title: "b" },
    click,
    shows("v:1"),
    { tag: "button", title: "c" },
    click,
    shows("v:2"),
  ],
};
