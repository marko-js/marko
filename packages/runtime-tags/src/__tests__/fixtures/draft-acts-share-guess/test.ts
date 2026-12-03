import type { TestConfig } from "../../main.test";

async function click(document: Document, selector: string) {
  document.querySelector<HTMLElement>(selector)!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

function restore(document: Document) {
  const window = document.defaultView!;
  window.dispatchEvent(
    new window.PageTransitionEvent("pageshow", { persisted: true }),
  );
}

// A draft holds one guess, the latest, until every act that wrote it ends.
export const config: TestConfig = {
  steps: [
    {},
    (document: Document) => click(document, "a"),
    (document: Document) => click(document, "button"),
    restore,
  ],
};
