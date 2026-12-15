import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, navigate } from "../../utils/resolve";

function type(text: string) {
  return function typeNote(document: Document) {
    const el = document.querySelector("input")!;
    el.value = text;
    el.dispatchEvent(
      new document.defaultView!.Event("input", { bubbles: true }),
    );
  };
}
function submit(document: Document) {
  document.querySelector("form")!.requestSubmit();
}
function follow(document: Document) {
  document.querySelector("a")!.click();
}
function reset(document: Document) {
  document.querySelector<HTMLButtonElement>("[type=reset]")!.click();
}

function shows(note: string) {
  return named(function assertShown(document: Document) {
    assert.equal(document.querySelector("input")!.value, note);
  });
}

// A draft's field in the form a submit's navigation submitted is controlled, so it keeps
// what it shows through that reset and a link's navigation; a reset button returns it
// to the draft's source.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to reset the form.
  skip_csr: true,
  steps: [
    { note: "n1" },
    type("note typed"),
    navigate({ note: "n2" }, undefined, submit),
    shows("note typed"),
    navigate({ note: "n3" }, undefined, follow),
    shows("note typed"),
    type("note again"),
    reset,
    flushRAF,
    shows("n3"),
  ],
};
