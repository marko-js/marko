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
// One caller passes client state and the other a server value: each late member shows its
// caller's current value.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  skip_csr: true,
  steps: () => [
    { label: "a", b: "a", outer: resolveAfter(1, 2) },
    { label: "b", b: "b", outer: resolveAfter(1, 2) },
    wait,
    flush,
    wait,
    shows("s;b"),
  ],
};
