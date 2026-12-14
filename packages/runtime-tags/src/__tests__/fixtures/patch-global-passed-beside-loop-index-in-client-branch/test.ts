import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.toggle")!.click();
};
const shows = (text: string) =>
  named(function assertText(document: Document) {
    const texts = [...document.querySelectorAll("em")].map(
      (em) => em.textContent,
    );
    assert.equal(texts.join(";"), text);
  });
const brand = (brand: string) => ({
  $global: { brand, serializedGlobals: ["brand"] },
});

// Rows of a constant list pass `$global` joined with their index to a child: in a client branch,
// a patch changing the key reruns that join on the rows, which reads each row's index.
export const config: TestConfig = {
  patches: true,
  steps: [
    brand("p"),
    brand("q"),
    click,
    click,
    shows("q0;q1;q0;q1"),
    brand("r"),
    shows("r0;r1;r0;r1"),
  ],
};
