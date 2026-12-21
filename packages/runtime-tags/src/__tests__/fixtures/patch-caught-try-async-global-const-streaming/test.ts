import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, rejectAfter } from "../../utils/resolve";

const g = (label: string) => () => ({
  promise: rejectAfter(new Error("x")),
  $global: { data: { filters: { label } } },
});
const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(document.querySelector("div button")!.textContent, text);
  });

// A patch lands while the document still streams the `<await>`, and its rejection creates the
// `@catch`, which reads a `<const>` of `$global`: the next patch changing the key updates it.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    g("a")(),
    navigate(g("b")),
    shows("b"),
    navigate(g("c")),
    shows("c"),
  ],
};
