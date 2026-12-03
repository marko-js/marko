import type { TestConfig } from "../../main.test";

// A sync act whose click navigates nowhere ends in the frame, before the flush
// that would paint its change: the page never shows it.
async function click(document: Document) {
  document.querySelector("button")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

export const config: TestConfig = {
  steps: [{}, click],
};
