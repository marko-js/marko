import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// Canceling the submit undoes the handler's change to the draft.
// The form keeps the typed text because it never resets.
export const config: TestConfig = {
  patches: true,
  // A client render has no patch runtime to open the submit's act.
  skip_csr: true,
  steps: [{ msg: "src", plain: "p1" }, type, submit, named(assertUndone)],
};

function type(document: Document) {
  for (const name of ["msg", "plain"]) {
    const el = document.querySelector<HTMLInputElement>(`[name=${name}]`)!;
    el.value = name + " typed";
    el.dispatchEvent(
      new document.defaultView!.Event("input", { bubbles: true }),
    );
  }
}

// The frame its act is classified in, then the trailing task.
async function submit(document: Document) {
  document.querySelector("form")!.requestSubmit();
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

function assertUndone(document: Document) {
  assert.equal(
    document.querySelector<HTMLInputElement>("[name=msg]")!.value,
    "msg typed",
  );
  assert.equal(
    document.querySelector<HTMLInputElement>("[name=plain]")!.value,
    "plain typed",
  );
}
