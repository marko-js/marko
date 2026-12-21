import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const call = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".call")!.click();
};
const shows = (log: string, out: string) =>
  named(function assertShown(document: Document) {
    assert.equal(document.querySelector("pre")!.textContent, log);
    assert.equal(document.getElementById("out")!.textContent, out);
  });

// A tag passes a `<define>` body it is handed as content a function that reads a `<let>` beside
// its input: the client makes it anew as it renders the tag, so the page links no record.
export const config: TestConfig = {
  patches: true,
  // The logs are client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { title: "a", label: "k" },
    { title: "b", label: "k" },
    shows("new;new;", ""),
    call,
    shows("new;new;", "v:b1"),
    { title: "c", label: "k" },
    shows("new;new;new;", "v:b1"),
    call,
    shows("new;new;new;", "v:c1"),
  ],
};
