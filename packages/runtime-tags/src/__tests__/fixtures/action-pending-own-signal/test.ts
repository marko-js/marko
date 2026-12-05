import type { TestConfig } from "../../main.test";

async function click(document: Document) {
  document.querySelector("a")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

// An action's function and its `pending` are separate values: `pending` renders
// alone, and the effect reading only the function does not run again.
export const config: TestConfig = {
  steps: [{ auto: false }, click],
};
