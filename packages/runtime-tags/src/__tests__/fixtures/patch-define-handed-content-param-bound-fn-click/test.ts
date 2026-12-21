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

// The handed body reads nothing from its owner. A call still binds through
// that owner after each patch replaces the function.
export const config: TestConfig = {
  patches: true,
  // The logs are client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { title: "a" },
    { title: "b" },
    shows("new;new;", ""),
    call,
    shows("new;new;", "v:b"),
    { title: "c" },
    shows("new;new;new;", "v:b"),
    call,
    shows("new;new;new;", "v:c"),
  ],
};
