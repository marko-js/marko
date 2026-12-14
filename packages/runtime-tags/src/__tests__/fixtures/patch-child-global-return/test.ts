import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.toggle")!.click();
};
const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(
      [...document.querySelectorAll("em")].map((e) => e.textContent).join("|"),
      text,
    );
  });
const brand = (brand: string) => ({
  $global: { brand, serializedGlobals: ["brand"] },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    brand("p"),
    brand("q"),
    shows("q|q"),
    click,
    click,
    brand("r"),
    shows("r|r"),
  ],
};
