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

// A child a patch creates holds a function in an uncontrolled `<let>`: a call reads
// the param the patch writes into the created scope, then into the paired one.
export const config: TestConfig = {
  patches: true,
  // The output is a handler's write; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { show: false, title: "a" },
    { show: true, title: "b" },
    call,
    shows("v:b"),
    { show: true, title: "c" },
    call,
    shows("v:c"),
  ],
};
