import type { TestConfig } from "../../main.test";

async function click(document: Document) {
  document.querySelector("a")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

export const config: TestConfig = {
  steps: [{}, click],
};
