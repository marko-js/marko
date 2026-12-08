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

// A child takes a function as it is and calls it only while it renders: its input holds the
// same function, so the call keeps nothing and the function is not registered.
export const config: TestConfig = {
  steps: [{ title: "a" }, call, shows("v:a")],
};
