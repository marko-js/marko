import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { flushRAF, named, navigate } from "../../utils/resolve";

function field(document: Document, name: string) {
  return document.querySelector<HTMLInputElement>(`[name=${name}]`)!;
}
function fire(el: Element, type: string) {
  el.dispatchEvent(
    new el.ownerDocument.defaultView!.Event(type, { bubbles: true }),
  );
}

function edit(document: Document) {
  for (const name of ["plain", "wrapped", "text"]) {
    const el = field(document, name);
    el.value = name + " typed";
    fire(el, "input");
  }
  for (const prefix of ["", "w"]) {
    field(document, prefix + "agree").click();
    document
      .querySelector<HTMLInputElement>(`[name=${prefix}size][value=m]`)!
      .click();
    const select = document.querySelector<HTMLSelectElement>(
      `[name=${prefix}color]`,
    )!;
    select.value = "blue";
    fire(select, "input");
  }
}
function typePlain(document: Document) {
  const el = field(document, "plain");
  el.value = "plain again";
  fire(el, "input");
}
function submit(document: Document) {
  document.querySelector("form")!.requestSubmit();
}
function follow(document: Document) {
  document.querySelector("a")!.click();
}
function typeAgain(document: Document) {
  const el = field(document, "text");
  el.value = "text again";
  fire(el, "input");
}
function reset(document: Document) {
  document.querySelector<HTMLButtonElement>("[type=reset]")!.click();
}

function shows(plain: string, wrapped: string, text: string) {
  return named(function assertShown(document: Document) {
    assert.equal(field(document, "plain").value, plain);
    // Bound through `:=` with no change handler passed, so uncontrolled.
    assert.equal(field(document, "wrapped").value, wrapped);
    assert.equal(field(document, "text").value, text);
    assert.equal(field(document, "agree").checked, true);
    assert.equal(
      document.querySelector<HTMLInputElement>("[name=size][value=m]")!.checked,
      true,
    );
    assert.equal(
      document.querySelector<HTMLSelectElement>("[name=color]")!.value,
      "blue",
    );
    // Bound through `:=` with no change handler passed, so uncontrolled.
    assert.equal(field(document, "wagree").checked, false);
    assert.equal(
      document.querySelector<HTMLInputElement>("[name=wsize][value=s]")!
        .checked,
      true,
    );
    assert.equal(
      document.querySelector<HTMLSelectElement>("[name=wcolor]")!.value,
      "red",
    );
  });
}

const page = {
  plain: "p1",
  wrapped: "w1",
  text: "t1",
  agree: false,
  size: "s",
  color: "red",
};

// The form a submit's navigation submitted resets after the flush that applied
// it: its uncontrolled field shows the default the page wrote, and each controlled one
// keeps what it shows, as its new default. A link's navigation resets nothing. A
// later reset button returns a `<let>`'s field to what it showed then.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to reset the form.
  skip_csr: true,
  steps: [
    page,
    edit,
    navigate({ ...page, plain: "p2", wrapped: "w2" }, undefined, submit),
    shows("p2", "w2", "text typed"),
    typePlain,
    navigate({ ...page, plain: "p3", wrapped: "w3" }, undefined, follow),
    shows("plain again", "w2", "text typed"),
    typeAgain,
    reset,
    flushRAF,
    shows("p3", "w3", "text typed"),
  ],
};
