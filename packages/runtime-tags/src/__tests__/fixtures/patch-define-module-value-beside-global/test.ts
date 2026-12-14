import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.toggle")!.click();
};
const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("em")!.textContent, text);
  });
const step = (label: string, brand: string) => ({
  label,
  $global: { brand, serializedGlobals: ["brand"] },
});

// A `<define>` declared at the root reads a module value beside `$global`, and is called under
// state: a patch changing only the `$global` key reruns the read, which no input of the call starts.
export const config: TestConfig = {
  patches: true,
  steps: [
    step("a", "p"),
    step("a", "q"),
    shows("qkma"),
    step("b", "r"),
    shows("rkmb"),
    click,
    click,
    step("c", "s"),
    shows("skmc"),
  ],
};
