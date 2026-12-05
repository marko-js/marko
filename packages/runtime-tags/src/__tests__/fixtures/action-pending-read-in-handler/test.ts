import type { TestConfig } from "../../main.test";

async function click(document: Document) {
  document.querySelector("a")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

// A handler reads `pending` as it runs, `false` once resumed as when client-rendered,
// so a second click while the first navigation holds its act calls nothing.
export const config: TestConfig = {
  steps: [{}, click, click],
};
