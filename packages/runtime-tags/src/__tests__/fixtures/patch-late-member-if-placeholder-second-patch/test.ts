import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flush, named, resolveAfter, wait } from "../../utils/resolve";
const shows = (want: string) =>
  named(function assertText(document: Document) {
    const got = [...document.querySelectorAll("span")]
      .map((el) => el.textContent)
      .join(";");
    assert.equal(got, want);
  });
// Two patches land before the body streams: the member shows the second's value.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  skip_csr: true,
  steps: () => [
    { label: "a", outer: resolveAfter(1, 3) },
    { label: "b", outer: resolveAfter(1, 3) },
    { label: "c", outer: resolveAfter(1, 3) },
    wait,
    flush,
    wait,
    shows("c"),
  ],
};
