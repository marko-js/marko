import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertShown(document: Document) {
    assert.equal(document.querySelector("pre")!.textContent, text);
  });

// A tag passes its own function with filled references to a `<define>` body it is handed as
// content, which takes no params: nothing holds the function, so the page links no record.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a", label: "k" }, { title: "b", label: "l" }, shows("l")],
};
