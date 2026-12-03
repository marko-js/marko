import type { TestConfig } from "../../main.test";

async function click(document: Document) {
  document.querySelector("a")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

// An action stored in another value is a new callable as `.pending` changes, so
// what reads it through that value updates.
export const config: TestConfig = {
  steps: [{}, click],
};
