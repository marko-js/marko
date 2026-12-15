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

// A dynamic tag passes the `<define>` it chooses a `<const>`'s function that reads only an element,
// beside an attribute a patch changes: the effect reads both, and each patch binds the same function.
export const config: TestConfig = {
  patches: true,
  // The log is client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { on: true, title: "a" },
    { on: true, title: "b" },
    shows("newa;sameb;", ""),
    call,
    shows("newa;sameb;", "v"),
    { on: true, title: "c" },
    shows("newa;sameb;samec;", "v"),
  ],
};
