import type { TestConfig } from "../../main.test";

// An act holds its change until its promise settles: a fulfilled one answers it,
// so the draft shows its source; a rejected one undoes the change.
export const config: TestConfig = {
  steps: [{}, click("b"), settle("resolve"), click("c"), settle("reject")],
};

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

function settle(how: "resolve" | "reject") {
  return async (document: Document) => {
    const { settle } = document.defaultView as any;
    settle[how](new Error("refused"));
    await new Promise(setImmediate);
  };
}
