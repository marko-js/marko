import type { TestConfig } from "../../main.test";

// The change removes the row holding its action; the act ends after that row
// is gone, and its source brings a fresh row back.
export const config: TestConfig = {
  steps: [{}, remove, settle],
};

async function remove(document: Document) {
  document
    .querySelectorAll("button")
    .values()
    .find((button) => button.textContent!.startsWith("b"))!
    .click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

async function settle(document: Document) {
  (document.defaultView as any).settle();
  await new Promise(setImmediate);
}
