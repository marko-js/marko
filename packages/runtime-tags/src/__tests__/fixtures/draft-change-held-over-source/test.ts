import type { TestConfig } from "../../main.test";

function click(text: string) {
  return async (document: Document) => {
    document
      .querySelectorAll("button")
      .values()
      .find((button) => button.textContent === text)!
      .click();
    await new Promise(document.defaultView!.requestAnimationFrame);
  };
}

async function settle(document: Document) {
  (document.defaultView as any).settle();
  await new Promise(setImmediate);
}

// The change reads back at once and shows while its act is open, over a source
// that changes beneath it; the act's end shows the source.
export const config: TestConfig = {
  steps: [{}, click("act"), click("source"), settle],
};
