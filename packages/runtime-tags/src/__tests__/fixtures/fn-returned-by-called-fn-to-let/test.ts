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

// A `<let>`'s value calls a function that returns another, which a handler calls from the
// `<let>`: the returned function stays registered, though the one called for it is not.
export const config: TestConfig = {
  steps: [{ title: "a" }, call, shows("v:a")],
};
