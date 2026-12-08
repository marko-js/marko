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

// A child reading `input` whole calls its method, which returns the arrow function beside it by
// `this` for a row whose handler calls it: the method reads no binding, so it stays registered.
export const config: TestConfig = {
  steps: [{ title: "a" }, call, shows("v:a")],
};
