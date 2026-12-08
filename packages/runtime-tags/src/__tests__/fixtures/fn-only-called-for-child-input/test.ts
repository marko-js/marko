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

// A child's input calls a function and the child's handler reads the result: nothing
// holds the function, so it is not registered.
export const config: TestConfig = {
  steps: [{ title: "a" }, call, shows("v:a")],
};
