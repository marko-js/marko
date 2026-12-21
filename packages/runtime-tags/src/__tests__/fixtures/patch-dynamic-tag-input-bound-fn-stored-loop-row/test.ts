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

// A dynamic tag in a loop row passes the row's function to the `<define>` it chooses, whose
// effect stores it: the function's bind marks the param, which re-runs the effect.
export const config: TestConfig = {
  patches: true,
  // The log is client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { on: true, items: ["a"] },
    { on: true, items: ["b"] },
    shows("new;new;", ""),
    call,
    shows("new;new;", "v:b"),
  ],
};
