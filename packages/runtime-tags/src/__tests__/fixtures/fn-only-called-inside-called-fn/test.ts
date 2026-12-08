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

// A second function calls the first and a loop's `of` calls the second: each call hands
// on a result, so neither function is registered.
export const config: TestConfig = {
  steps: [{ title: "a" }, call, shows("v:a")],
};
