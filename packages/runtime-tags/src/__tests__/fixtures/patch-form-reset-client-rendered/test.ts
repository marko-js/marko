import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

function field(document: Document, name: string) {
  return document.querySelector<HTMLInputElement>(`[name=${name}]`)!;
}

function open(document: Document) {
  document.querySelector("button")!.click();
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
  document.querySelector("form")!.requestSubmit();
}
const shows = named(function assertShown(document: Document) {
  assert.equal(field(document, "plain").value, "p2");
  assert.equal(field(document, "text").value, "text typed");
  assert.equal(document.querySelector("p")!.textContent, "text typed");
});

// A form the client rendered resets as a server-rendered one does after its
// submit's flush applied: the uncontrolled field shows the page's new default,
// and the controlled one keeps what it shows.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to reset the form.
  skip_csr: true,
  steps: [
    { plain: "p1", text: "t1" },
    open,
    edit,
    navigate({ plain: "p2", text: "t1" }, undefined, submit),
    shows,
  ],
};
