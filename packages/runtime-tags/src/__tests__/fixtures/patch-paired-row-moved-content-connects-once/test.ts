import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const connects = new WeakMap<Document, string[]>();

const defineProbe = named(function defineProbe(document: Document) {
  const window = document.defaultView!;
  const log: string[] = [];
  connects.set(document, log);
  window.customElements.define(
    "x-probe",
    class extends window.HTMLElement {
      connectedCallback() {
        log.push("+" + this.getAttribute("data-id"));
      }
      disconnectedCallback() {
        log.push("-" + this.getAttribute("data-id"));
      }
    },
  );
});

// Content a patch adds to a row it keeps and moves connects once, after the move, as a
// client render's closures add it; a row it creates beside them connects once too.
const connectedOnce = named(function connectedOnce(document: Document) {
  assert.deepEqual(connects.get(document)!.toSorted(), ["+a", "+b", "+c"]);
});

export const config: TestConfig = {
  patches: true,
  steps: [
    { items: [{ id: "a" }, { id: "b" }], show: false },
    defineProbe,
    { items: [{ id: "b" }, { id: "a" }, { id: "c" }], show: true },
    connectedOnce,
  ],
};
