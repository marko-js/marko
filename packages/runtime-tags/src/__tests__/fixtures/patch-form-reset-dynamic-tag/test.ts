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
  assert.equal(document.querySelector("input")!.value, "p2");
});

// A dynamic tag whose name may be a string may render a `<form>`, so it links
// the reset as `<form>` does.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to reset the form.
  skip_csr: true,
  steps: [
    { plain: "p1" },
    type,
    navigate({ plain: "p2" }, undefined, submit),
    reset,
  ],
};
