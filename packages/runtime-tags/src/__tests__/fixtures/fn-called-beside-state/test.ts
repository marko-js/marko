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

// A text calls a function beside a `<let>`: the client renders it again as the `<let>`
// changes and reads the function from its scope, so it stays registered.
export const config: TestConfig = {
  steps: [{ title: "a" }, call, shows("v:a1")],
};
