import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// A branch a patch creates gives its `<script>` and `<style>`s the page's nonce, as a
// client render does, never the patch request's, and before they connect.
function createdNonces(document: Document) {
  const created = [...document.querySelectorAll("script, style")].filter((el) =>
    /fromBranch|color/.test(el.textContent!),
  );
  assert.equal(created.length, 3);
  for (const el of created) assert.equal(el.getAttribute("nonce"), "doc");
  assert.deepEqual(connectedNonces, []);
}

// Each nonce set on an element already in the document, which a CSP would have refused.
const connectedNonces: string[] = [];
function watchNonces(document: Document) {
  const proto = document.defaultView!.Element.prototype;
  const { setAttribute } = proto;
  proto.setAttribute = function (name: string, value: string) {
    if (name === "nonce" && this.isConnected)
      connectedNonces.push(this.tagName);
    setAttribute.call(this, name, value);
  };
}

const step = (show: boolean, n: number) => ({
  show,
  attrs: { "data-x": "x" + n },
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    step(false, 0),
    named(watchNonces),
    step(true, 1),
    named(createdNonces),
    step(true, 2),
    named(createdNonces),
    step(false, 3),
    step(true, 4),
    named(createdNonces),
  ],
};
