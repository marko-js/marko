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

// A loop's `of` calls a function and so does a handler: the handler reads it from its
// scope when it runs, so it stays registered.
export const config: TestConfig = {
  steps: [{ title: "a" }, call, shows("v:a")],
};
