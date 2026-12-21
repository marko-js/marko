import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const connected = new WeakMap<Document, string[]>();

const defineRow = named(function defineRow(document: Document) {
  const window = document.defaultView!;
  const log: string[] = [];
  connected.set(document, log);
  window.customElements.define(
    "x-row",
    class extends window.HTMLElement {
      connectedCallback() {
        log.push(
          `${this.getAttribute("label")} ${this.getAttribute("data-id")}`,
        );
      }
    },
  );
});

// The rows that connected since the last check, with the attributes each had then.
const connectedWith = (...rows: string[]) =>
  named(function connectedWith(document: Document) {
    assert.deepEqual(connected.get(document)!.splice(0), rows);
  });

// A custom element in loop rows a patch creates reads its attributes as it connects, as
// a client render's does; a kept row neither reconnects nor changes, and a removed one goes.
export const config: TestConfig = {
  patches: true,
  steps: [
    { items: [] },
    defineRow,
    { items: [{ id: "a", label: "A" }] },
    connectedWith("A a"),
    {
      items: [
        { id: "b", label: "B" },
        { id: "a", label: "A" },
      ],
    },
    connectedWith("B b"),
    {
      items: [
        { id: "a", label: "A" },
        { id: "c", label: "C" },
      ],
    },
    connectedWith("C c"),
  ],
};
