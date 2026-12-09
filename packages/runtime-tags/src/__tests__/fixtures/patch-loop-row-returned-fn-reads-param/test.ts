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

// A loop's `of` calls a function that returns another, which reads its template's param:
// the rows take the returned function, so the patch writes the param.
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
