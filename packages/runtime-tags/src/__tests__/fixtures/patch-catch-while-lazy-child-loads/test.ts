import type { TestConfig } from "../../main.test";
import { release, wait } from "../../utils/resolve";

// A patch's `@catch` takes the place of a `<try>` showing its `@placeholder` while
// a lazy child loads: the child landing later stays out of the page.
export const config: TestConfig = {
  patches: true,
  hold_load: ["child"],
  // A client render loads the child at once; this page holds it till `release`.
  skip_csr: true,
  steps: [
    { fail: false },
    (document: Document) => document.querySelector("button")!.click(),
    wait,
    { fail: true },
    release,
    wait,
  ],
};
