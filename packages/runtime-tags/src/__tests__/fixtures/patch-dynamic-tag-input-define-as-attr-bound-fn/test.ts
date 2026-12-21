import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertShown(document: Document) {
    assert.equal(document.querySelector("p")!.textContent, text);
  });

// A dynamic tag whose name the template cannot know takes a `<define>` as an attribute beside a
// function with a filled reference: it does not render the `<define>` by name, so no record links.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, { title: "b" }, shows("b")],
};
