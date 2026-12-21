import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

function type(document: Document) {
  const el = document.querySelector("input")!;
  el.value = "typed";
  el.dispatchEvent(new document.defaultView!.Event("input", { bubbles: true }));
}
function submit(document: Document) {
  document.querySelector("form")!.requestSubmit();
}
const reset = named(function assertReset(document: Document) {
  assert.equal(document.querySelector("input")!.value, "");
});

// A submit whose page is unchanged gets a response with no flush, and its form
// resets as the response ends, as the form a document streams would.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to reset the form.
  skip_csr: true,
  steps: [{}, type, navigate({}, undefined, submit), reset],
};
