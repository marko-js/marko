import type { TestConfig } from "../../main.test";

// A handler reads `pending` as it runs, `false` once resumed as when client-rendered,
// so a second click while the first act's promise is pending calls nothing.
export const config: TestConfig = {
  steps: [{}, click, click],
};

async function click(document: Document) {
  document.querySelector("a")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}
