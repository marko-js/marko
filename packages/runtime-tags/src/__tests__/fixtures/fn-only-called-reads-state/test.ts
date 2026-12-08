import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const call = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".call")!.click();
};
const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
};
const shows = (text: string) =>
  named(function assertOutput(document: Document) {
    assert.equal(document.querySelector("#out")!.textContent, text);
  });

// The function reads a `<let>`, so the loop calling it renders again on the client: that
// call site makes the function itself, and nothing reads a registered one.
export const config: TestConfig = {
  steps: [{}, inc, call, shows("v:1")],
};
