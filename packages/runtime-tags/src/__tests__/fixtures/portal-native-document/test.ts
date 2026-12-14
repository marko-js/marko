import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

function check({ body }: Document) {
  assert.ok(body.classList.contains("extra"));
  assert.equal(body.style.getPropertyValue("--x"), "1");
}

export const config: TestConfig = {
  skip_csr: true,
  steps: [{}, toggle, check, toggle, check],
};
