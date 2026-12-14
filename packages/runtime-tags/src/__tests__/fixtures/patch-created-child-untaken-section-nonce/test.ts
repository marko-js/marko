import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function createdNonces(document: Document) {
  const created = [...document.querySelectorAll("script, style")].filter((el) =>
    /fromChild|color: red/.test(el.textContent!),
  );
  assert.equal(created.length, 2);
  for (const el of created) assert.equal(el.getAttribute("nonce"), "doc");
}

const step = (show: boolean, n: number) => ({
  show,
  label: "l" + n,
  start: n,
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

// Control for patch-created-child-untaken-body-nonce: a `<section>` in the untaken
// branch flags no page, so the created child's root takes what it needs.
export const config: TestConfig = {
  patches: true,
  steps: [
    step(false, 0),
    step(true, 1),
    named(createdNonces),
    step(true, 2),
    named(createdNonces),
    step(false, 3),
    step(true, 4),
    named(createdNonces),
  ],
};
