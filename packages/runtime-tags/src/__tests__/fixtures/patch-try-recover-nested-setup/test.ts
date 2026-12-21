import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";

const click = (selector: string) => (doc: Document) =>
  doc.querySelector<HTMLButtonElement>(selector)!.click();

const check = (text?: string) => (doc: Document) =>
  assert.equal(doc.querySelector(".kid")?.textContent, text);

export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: "POST",
  steps: [
    { label: "a", show: true },
    click(".kid"),
    check("a!"),
    click(".page"),
    check(),
    click(".page"),
    check(),
    { label: "b", show: true },
    check("b"),
    click(".kid"),
    check("b!"),
    { label: "c", show: true },
    check("b!"),
  ],
};
