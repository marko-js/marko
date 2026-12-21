import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter } from "../../utils/resolve";

// The field as the step typed into it: a pending `<await>` detaches its body.
let field: HTMLInputElement;
function type(document: Document) {
  field = document.querySelector("[name=inner]")!;
  field.value = "typed";
  field.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}
function submit(document: Document) {
  document.querySelector("form")!.requestSubmit();
}
const held = named(function assertHeld() {
  assert.equal(field.value, "typed");
});
const reset = named(function assertReset() {
  assert.equal(field.value, "i2");
});

// A form in nested `<await>`s resets after the flush with the inner body: the
// outer body's flush brings the inner `<await>` pending, which holds it on.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to reset the form.
  skip_csr: true,
  steps: () => [
    { outer: Promise.resolve("o1"), inner: Promise.resolve("i1") },
    type,
    navigate(
      () => ({ outer: resolveAfter("o2", 1), inner: resolveAfter("i2", 2) }),
      held,
      submit,
    ),
    reset,
  ],
};
