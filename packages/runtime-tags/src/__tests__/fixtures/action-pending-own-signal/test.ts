import type { TestConfig } from "../../main.test";

async function click(document: Document) {
  document.querySelector("a")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

// An action only called, bound and read for `.pending` stays one callable: its
// `.pending` renders alone, and the effect calling it does not run again.
export const config: TestConfig = {
  steps: [{ auto: false }, click],
};
