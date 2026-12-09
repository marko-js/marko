import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function type(document: Document) {
  const el = document.querySelector("input")!;
  el.value = "typed";
  el.dispatchEvent(new document.defaultView!.Event("input", { bubbles: true }));
}
const showsCreated = named(function assertCreated(document: Document) {
  const q = document.querySelector<HTMLInputElement>("[name=q]")!;
  assert.equal(q.value, "typed");
  assert.equal(q.defaultValue, "a");
  assert.equal(
    document.querySelector<HTMLInputElement>("[name=detail]")!.value,
    "more",
  );
  assert.equal(document.querySelector("span")!.textContent, "more");
  assert.equal(
    document.querySelector<HTMLInputElement>("[name=copy]")!.value,
    "typed",
  );
  assert.equal(document.querySelector("p")!.textContent, "typed");
});

// A submission's page creates fields bound to state: one seeded in the new branch
// starts from the server's value, and one bound to state the page kept shows that state.
export const config: TestConfig = {
  patches: true,
  steps: [{ q: "a" }, type, { q: "b", more: "more" }, showsCreated],
};
