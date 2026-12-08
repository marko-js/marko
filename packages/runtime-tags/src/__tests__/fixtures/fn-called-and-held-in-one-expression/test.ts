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

// One `of` both holds a function and calls it, and the first row's handler calls the held
// one: a read that is not a call hands the function on, so it stays registered.
export const config: TestConfig = {
  steps: [{ title: "a" }, call, shows("v:a")],
};
