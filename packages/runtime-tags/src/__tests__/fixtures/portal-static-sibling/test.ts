import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
export const config: TestConfig = {
  skip_csr: true,
  steps: [{}, toggle, check("after"), toggle, check("12after")],
};
function toggle(d: Document) {
  d.querySelector("button")!.click();
}
function check(text: string) {
  return (d: Document) => {
    const el = d.getElementById("list")!;
    assert.equal(el.textContent, text);
    assert.ok(el.classList.contains("extra"));
  };
}
