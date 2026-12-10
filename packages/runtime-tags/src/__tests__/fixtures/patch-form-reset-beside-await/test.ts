import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter } from "../../utils/resolve";

let field: HTMLInputElement;
function type(document: Document) {
  field = document.querySelector("[name=text]")!;
  field.value = "typed";
  field.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}
function submit(document: Document) {
  document.querySelector("form")!.requestSubmit();
}
const reset = named(function assertReset() {
  assert.equal(field.value, "t2");
});

// A main stream form resets after the first flush, though an `<await>` before it
// and one the flush creates after it (its body detached) still pend.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to reset the form.
  skip_csr: true,
  steps: () => [
    { shown: Promise.resolve("s1"), text: "t1" },
    type,
    navigate(
      () => ({
        shown: resolveAfter("s2"),
        created: resolveAfter("c2"),
        text: "t2",
      }),
      reset,
      submit,
    ),
  ],
};
