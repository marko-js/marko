import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter } from "../../utils/resolve";

// Each field as its step typed into it: a pending `<await>` detaches its body.
const fields: Record<string, HTMLInputElement> = {};
function type(document: Document, name: string, text = name + " typed") {
  const el = (fields[name] = document.querySelector(`[name=${name}]`)!);
  el.value = text;
  el.dispatchEvent(new document.defaultView!.Event("input", { bubbles: true }));
}
function submit(action: string) {
  return (document: Document) =>
    document
      .querySelector<HTMLFormElement>(`[action="/${action}"]`)!
      .requestSubmit();
}
function shown(name: string, value: string) {
  assert.equal(fields[name].value, value);
}

const typeMain = named(function typeMain(document: Document) {
  type(document, "main");
});
const typeReply = named(function typeReply(document: Document) {
  type(document, "reply");
  type(document, "note");
});
const typeStatic = named(function typeStatic(document: Document) {
  type(document, "static");
});
// Reset after the first flush; typed into again while the rest streams, it
// keeps that text: a later flush resets nothing more.
const mainReset = named(function mainReset(document: Document) {
  shown("main", "m2");
  type(document, "main", "main again");
});
const mainKept = named(function mainKept() {
  shown("main", "main again");
});
const replyHeld = named(function replyHeld() {
  shown("reply", "reply typed");
});
const replyReset = named(function replyReset() {
  shown("reply", "r3");
  shown("note", "note typed");
});
const staticHeld = named(function staticHeld() {
  shown("static", "static typed");
});
const staticReset = named(function staticReset() {
  shown("static", "");
});

// A submitted form resets after the flush that applied its content, as a
// document's stream brings it: a main stream form after the first flush, one in
// an `<await>` body after the flush settling that body. A form whose scope gets no
// entry (`<static-form>`) counts the flush settling its nearest content too. A
// scope after the `<await>` (`<step-note>`) patched in the first flush does not
// release the body's hold.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to reset the form.
  skip_csr: true,
  steps: () => [
    { step: 1, main: "m1", note: "n1", thread: Promise.resolve("r1") },
    typeMain,
    navigate(
      () => ({ step: 2, main: "m2", note: "n1", thread: resolveAfter("r2") }),
      mainReset,
      submit("main"),
    ),
    mainKept,
    typeReply,
    navigate(
      () => ({ step: 3, main: "m2", note: "n1", thread: resolveAfter("r3") }),
      replyHeld,
      submit("reply"),
    ),
    replyReset,
    typeStatic,
    navigate(
      () => ({ step: 4, main: "m2", note: "n1", thread: resolveAfter("r4") }),
      staticHeld,
      submit("static"),
    ),
    staticReset,
  ],
};
