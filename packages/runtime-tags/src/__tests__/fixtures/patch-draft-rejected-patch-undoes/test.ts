import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

function next(document: Document) {
  document.querySelector("a")!.click();
}

// A few tasks after the rejection, the act's change is undone.
const undone = named(async function assertUndone(document: Document) {
  for (let i = 5; i--;) await new Promise(setImmediate);
  assert.equal(document.querySelector("a")!.textContent, "1");
});

// A link's patch that fails (another build's answer) ends the act it claimed with no
// answer, so the page that stays shows the draft's source again.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  stay_on_rejection: true,
  patch_build: "b2",
  // A client render has no navigation to claim the act.
  skip_csr: true,
  steps: [{ page: 1 }, navigate({ page: 2 }, undefined, next), undone],
};
