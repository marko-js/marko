import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

function clientNonce(document: Document) {
  const scripts = [...document.querySelectorAll("script")].filter((el) =>
    /fromContent/.test(el.textContent!),
  );
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].getAttribute("nonce"), "doc");
}

const step = (show: boolean, n: number) => ({
  show,
  label: "l" + n,
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

// A `<script>` in content a child renders only under client state, in a branch a patch
// creates: the client renders the content and gives it the page's nonce.
export const config: TestConfig = {
  patches: true,
  steps: [
    step(false, 0),
    step(true, 1),
    toggle,
    named(clientNonce),
    step(true, 2),
    toggle,
    toggle,
    named(clientNonce),
  ],
};
