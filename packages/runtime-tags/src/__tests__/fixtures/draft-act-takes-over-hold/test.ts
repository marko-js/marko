import type { TestConfig } from "../../main.test";

async function click(document: Document, selector: string) {
  document.querySelector<HTMLElement>(selector)!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

async function settle(document: Document) {
  (document.defaultView as any).settle();
  await new Promise(setImmediate);
}

// A draft belongs to the last act that changed it: that act's end, with no answer,
// returns it to its source while the earlier act still waits.
export const config: TestConfig = {
  steps: [
    {},
    (document: Document) => click(document, "button:first-of-type"),
    (document: Document) => click(document, "button:last-of-type"),
    settle,
  ],
};
