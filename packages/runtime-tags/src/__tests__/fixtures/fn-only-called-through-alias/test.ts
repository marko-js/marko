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

// A `<const>` names a function and a loop's `of` calls it by that name: the alias holds
// the function as it is, so a call of it keeps nothing and it is not registered.
export const config: TestConfig = {
  steps: [{ title: "a" }, call, shows("v:a")],
};
