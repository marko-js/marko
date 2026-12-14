import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flushRAF, named } from "../../utils/resolve";

function field(document: Document, name: string) {
  return document.querySelector<HTMLInputElement>(`[name=${name}]`)!;
}

function edit(document: Document) {
  for (const name of ["plain", "wrapped", "text"]) {
    const el = field(document, name);
    el.value = name + " typed";
    el.dispatchEvent(
      new document.defaultView!.Event("input", { bubbles: true }),
    );
  }
}
function reset(document: Document) {
  document.querySelector<HTMLButtonElement>("[type=reset]")!.click();
}

const kept = named(function assertKept(document: Document) {
  assert.equal(field(document, "plain").value, "plain typed");
  assert.equal(field(document, "text").value, "text typed");
});

const page = {
  plain: "p1",
  wrapped: "w1",
  text: "t1",
  agree: false,
  size: "s",
  color: "red",
};

// The submitted-form fixture's page without patches: new input moves each
// uncontrolled field's default and keeps what was typed, and a reset button
// gives every field its default, a `<let>`'s field its first value.
export const config: TestConfig = {
  // A client render creates the bound fields with their first values as defaults.
  equivalent: false,
  steps: [
    page,
    edit,
    { ...page, plain: "p2", wrapped: "w2" },
    kept,
    reset,
    flushRAF,
  ],
};
