import type { TestConfig } from "../../main.test";

async function remove(document: Document) {
  document.querySelector<HTMLElement>("a[href='/remove/b']")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

function restore(document: Document) {
  const window = document.defaultView!;
  window.dispatchEvent(
    new window.PageTransitionEvent("pageshow", { persisted: true }),
  );
}

// The change removes the row holding its action; the act ends after that row
// is gone, and its source brings a fresh row back.
export const config: TestConfig = {
  steps: [{}, remove, restore],
};
