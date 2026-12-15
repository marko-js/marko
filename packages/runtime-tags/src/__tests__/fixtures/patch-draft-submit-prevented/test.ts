import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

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

const undone = named(function assertUndone(document: Document) {
  assert.equal(
    document.querySelector<HTMLInputElement>("[name=msg]")!.value,
    "msg typed",
  );
  assert.equal(
    document.querySelector<HTMLInputElement>("[name=plain]")!.value,
    "plain typed",
  );
});

// A submit its handler prevented doesn't navigate: its act ends with no answer,
// so the draft its handler changed shows what it did before, and the form keeps
// what was typed, with no reset.
export const config: TestConfig = {
  patches: true,
  // A client render has no patch runtime to open the submit's act.
  skip_csr: true,
  steps: [{ msg: "src", plain: "p1" }, type, submit, undone],
};
