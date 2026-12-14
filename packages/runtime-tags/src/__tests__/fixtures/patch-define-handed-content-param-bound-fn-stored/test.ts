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

// A tag passes its own function with filled references to a `<define>` body it is handed as
// content, which stores it and reads its owner: each new function re-runs the body's effect.
export const config: TestConfig = {
  patches: true,
  // The logs are client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { title: "a", label: "k" },
    { title: "b", label: "k" },
    shows("new;new;", ""),
    call,
    shows("new;new;", "v:b"),
    { title: "c", label: "k" },
    shows("new;new;new;", "v:b"),
    call,
    shows("new;new;new;", "v:c"),
  ],
};
