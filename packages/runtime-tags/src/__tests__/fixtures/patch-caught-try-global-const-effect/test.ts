import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const g = (fail: boolean, label: string) => ({
  $global: { data: { filters: { fail, label } } },
});
const shows = (label: string) =>
  named(function assertLabel(document: Document) {
    assert.equal(document.body.dataset.label, label);
  });

// A caught `<try>`'s `@catch` reads a `<const>` of `$global` in an effect: patches changing the key
// run it again.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    g(true, "a"),
    shows("a"),
    g(true, "b"),
    shows("b"),
    g(true, "c"),
    shows("c"),
  ],
};
