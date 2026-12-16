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

function settle(next: string) {
  return async (document: Document) => {
    (document.defaultView as any).settles[next]();
    await new Promise(setImmediate);
  };
}

// An act whose change a later act took over leaves the draft when it ends, answered
// or not: the later act's change shows until that act ends.
export const config: TestConfig = {
  steps: [{}, click("b"), click("c"), settle("b"), settle("c")],
};
