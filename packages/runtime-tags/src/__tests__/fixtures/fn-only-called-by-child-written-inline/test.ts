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

// An arrow written as the child's input, which the child calls only while it renders: the
// child's input holds it as it is, so the call keeps nothing and the function is not registered.
export const config: TestConfig = {
  steps: [{ title: "a" }, call, shows("v:a")],
};
