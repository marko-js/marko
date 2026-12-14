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
// A member in client state's `<if>`, in a body the document streams in order after a patch
// changed the server value it reads, shows the patched value.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  skip_csr: true,
  steps: () => [
    { label: "a", outer: resolveAfter(1, 2) },
    { label: "b", outer: resolveAfter(1, 2) },
    wait,
    flush,
    wait,
    shows("b"),
  ],
};
