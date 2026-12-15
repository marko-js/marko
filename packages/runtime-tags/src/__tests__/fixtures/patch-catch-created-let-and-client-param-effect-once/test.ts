import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

declare global {
  var effectRuns: number | undefined;
}

const effectRuns = (count: number) =>
  named(function assertEffectRuns(document: Document) {
    assert.equal(document.defaultView!.effectRuns || 0, count);
  });

// An effect reading its scope's own `<let>` and a param the caller passes client state runs once
// in a scope the patch creates: its members' renders complete the intersection, and the
// flush's setup render of it must not run it again.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    { msg: "m1" },
    { msg: "m1", error: "x" },
    effectRuns(1),
    { msg: "m2", error: "x" },
    effectRuns(2),
    click,
    effectRuns(3),
  ],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button.rename")!.click();
}
