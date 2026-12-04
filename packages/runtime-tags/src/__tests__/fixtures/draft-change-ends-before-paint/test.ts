import type { TestConfig } from "../../main.test";

// A sync act whose click navigates nowhere ends with its update's render, and its
// undone change renders in the same task: the frame never paints it.
async function click(document: Document) {
  document.querySelector("button")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

export const config: TestConfig = {
  steps: [{}, click],
};
