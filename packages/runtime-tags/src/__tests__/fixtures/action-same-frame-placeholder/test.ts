import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

async function frame(document: Document) {
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

// An unrelated placeholder mounts in the frame the action is waiting for.
const load = named(async function load(document: Document) {
  await frame(document);
  document.querySelector<HTMLButtonElement>(".plain")!.click();
  await Promise.resolve();
  document.querySelector<HTMLButtonElement>(".load")!.click();
  await frame(document);
  await frame(document);
  assert.equal(document.querySelector("p")!.textContent, "pending");
  assert.equal(document.querySelector("b")?.textContent, "first");
  assert.equal(document.querySelector("i")?.textContent, "other loading");
});

export const config: TestConfig = {
  equivalent: false,
  steps: [{}, load],
};
