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
// A patch rejects (the page stays), and a later one changes the server value a member in client
// state's `<if>` reads: the body the document streams after both shows the later value.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  expect_rejection: true,
  stay_on_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => [
    { fail: false, label: "a", outer: resolveAfter(1, 3) },
    { fail: true, label: "x", outer: resolveAfter(1, 3) },
    { fail: false, label: "b", outer: resolveAfter(1, 3) },
    wait,
    flush,
    wait,
    shows("b"),
  ],
};
