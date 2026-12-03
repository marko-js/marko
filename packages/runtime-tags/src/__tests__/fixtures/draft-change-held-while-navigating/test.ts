import type { TestConfig } from "../../main.test";

async function navigate(document: Document) {
  document.querySelector("a")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

function changeSource(document: Document) {
  document.querySelector("button")!.click();
}

function restore(document: Document) {
  const window = document.defaultView!;
  window.dispatchEvent(
    new window.PageTransitionEvent("pageshow", { persisted: true }),
  );
}

// The change reads back at once and shows while its act's navigation is under
// way, over a source that changes beneath it; the act's end shows the source.
export const config: TestConfig = {
  steps: [{}, navigate, changeSource, restore],
};
