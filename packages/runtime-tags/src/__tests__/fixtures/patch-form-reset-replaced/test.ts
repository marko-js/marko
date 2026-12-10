import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

let submitted: HTMLFormElement;
function field(document: Document, name: string) {
  return document.querySelector<HTMLInputElement>(`[name=${name}]`)!;
}
function edit(document: Document) {
  for (const name of ["plain", "text"]) {
    const el = field(document, name);
    el.value = name + " typed";
    el.dispatchEvent(
      new document.defaultView!.Event("input", { bubbles: true }),
    );
  }
}
function submit(document: Document) {
  (submitted = document.querySelector("form")!).requestSubmit();
}
const fresh = named(function assertFresh(document: Document) {
  const form = document.querySelector("form")!;
  assert.notEqual(form, submitted);
  assert.equal(form.getAttribute("action"), "/two");
  assert.equal(field(document, "plain").value, "p2");
  assert.equal(field(document, "text").value, "text typed");
});

// A patch that replaces the submitted `<form>` renders a fresh one, which shows
// the page's defaults with no reset: the uncontrolled field the page's, the
// controlled one its `<let>`'s.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to reset the form.
  skip_csr: true,
  steps: [
    { step: 1, plain: "p1", text: "t1" },
    edit,
    navigate({ step: 2, plain: "p2", text: "t1" }, undefined, submit),
    fresh,
  ],
};
