import type { TestConfig } from "../../main.test";

// An action's function and `pending` stored in another value: what reads them
// through it updates, and the function resumes by its registration.
export const config: TestConfig = {
  steps: [{}, click],
};

async function click(document: Document) {
  document.querySelector("a")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}
