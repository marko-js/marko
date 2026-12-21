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

// A dynamic tag passes the `<define>` it chooses a function with a filled reference beside a `<let>`:
// the client renders the tag and makes the function, so the page links no bound function record.
export const config: TestConfig = {
  patches: true,
  // The log is client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { on: true, title: "a" },
    { on: true, title: "b" },
    shows("new;new;", ""),
    call,
    shows("new;new;", "v:b"),
  ],
};
