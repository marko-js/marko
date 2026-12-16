import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

export const config: TestConfig = {
  steps: [{}, save, refresh, saved, refreshed, named(checkEdit)],
};

async function save(document: Document) {
  document.querySelector<HTMLButtonElement>(".save")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

async function refresh(document: Document) {
  document.querySelector<HTMLButtonElement>(".refresh")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

async function saved(document: Document) {
  (document.defaultView as any).saved();
  await new Promise(setImmediate);
}

async function refreshed(document: Document) {
  (document.defaultView as any).refreshed();
  await new Promise(setImmediate);
}

function checkEdit(document: Document) {
  assert.equal(document.querySelector("p")!.textContent, "edited");
}
