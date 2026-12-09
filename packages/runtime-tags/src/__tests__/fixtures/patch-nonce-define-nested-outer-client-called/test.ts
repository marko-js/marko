import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

function clientNonce(document: Document) {
  const [script] = [...document.querySelectorAll("script")].filter((el) =>
    /fromInner/.test(el.textContent!),
  );
  assert.equal(script.getAttribute("nonce"), "doc");
}

const step = (n: number) => ({
  label: "l" + n,
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

// A `<script>` in a `<define>` body declared in one only client state calls: the client
// renders both and gives it the page's nonce.
export const config: TestConfig = {
  patches: true,
  steps: [
    step(0),
    toggle,
    named(clientNonce),
    step(1),
    toggle,
    step(2),
    toggle,
    named(clientNonce),
  ],
};
