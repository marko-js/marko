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

// A `<let>` takes a function a `<define>` body returns, and a `<script>` beside it stores the
// `<let>`: a call reads the body's param, which the patch writes into the body's scope.
export const config: TestConfig = {
  patches: true,
  // The output is a handler's write; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [
    { title: "a" },
    { title: "b" },
    call,
    shows("v:b"),
    { title: "c" },
    call,
    shows("v:c"),
  ],
};
