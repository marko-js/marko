import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function type(document: Document) {
  const input = document.querySelector("input")!;
  input.value = "typed";
  input.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}
const keepsTyped = named(function assertTyped(document: Document) {
  const input = document.querySelector("input")!;
  assert.equal(input.value, "typed");
  assert.equal(input.defaultValue, "b");
});

// A controllable field passed no change handler is uncontrolled: it keeps what the user
// typed and takes the default its new page writes, as a plain field does.
export const config: TestConfig = {
  patches: true,
  steps: [{ q: "a" }, type, { q: "b" }, keepsTyped],
};
