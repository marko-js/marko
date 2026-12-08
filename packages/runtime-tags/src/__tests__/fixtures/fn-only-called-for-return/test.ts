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

// A `<return>` calls a function and the caller's handler reads the result: the template
// returns the result, not the function, so it is not registered.
export const config: TestConfig = {
  steps: [{ title: "a" }, call, shows("v:a")],
};
