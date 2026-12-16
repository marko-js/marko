import type { TestConfig } from "../../main.test";

function click(selector: string) {
  return async (document: Document) => {
    document
      .querySelectorAll("button")
      .values()
      .find((el) => el.textContent === selector)!
      .click();
    await new Promise(document.defaultView!.requestAnimationFrame);
  };
}

async function settle(document: Document) {
  (document.defaultView as any).settle();
  await new Promise(setImmediate);
}

// The latest change wins: one outside any act unlinks the act holding the
// draft, so that act's end leaves it alone, and it keeps through new sources.
export const config: TestConfig = {
  steps: [{}, click("go"), click("type"), click("source"), settle],
};
