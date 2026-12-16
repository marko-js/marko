import type { TestConfig } from "../../main.test";

// An action's function and its `pending` are separate values: `pending` renders
// alone, and the effect reading only the function does not run again.
export const config: TestConfig = {
  steps: [{ auto: false }, click],
};

async function click(document: Document) {
  document.querySelector("a")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}
