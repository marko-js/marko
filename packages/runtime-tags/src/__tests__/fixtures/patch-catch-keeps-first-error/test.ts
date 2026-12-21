import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

function check(count: string, text: string) {
  return named(function checkTry(document) {
    assert.equal(document.querySelector("button")!.textContent, count);
    assert.equal(document.querySelector("span, p")!.textContent, text);
  });
}

// A new failure replaces the error while the counter outside the try stays live.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [
    { fail: false, msg: "a", label: "L1" },
    { fail: true, msg: "b", label: "L2" },
    check("0", "b|0|L2"),
    click,
    { fail: true, msg: "c", label: "L3" },
    check("1", "c|1|L3"),
    click,
    { fail: false, msg: "d", label: "L4" },
    check("2", "ok"),
  ],
};
