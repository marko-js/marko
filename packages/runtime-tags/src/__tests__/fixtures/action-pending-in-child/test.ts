import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [{}, click],
};

async function click(document: Document) {
  document.querySelector("a")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}
