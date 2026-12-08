import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const call = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".call")!.click();
};
const shows = (text: string) =>
  named(function assertOutput(document: Document) {
    assert.equal(document.querySelector("#out")!.textContent, text);
  });

// A function is an argument of a call whose result, called in a loop's `of`, hands it to a
// row's handler: a value computed from the function may give it back, so it stays registered.
export const config: TestConfig = {
  steps: [{ title: "a" }, call, shows("v:a")],
};
