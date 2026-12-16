import type { TestConfig } from "../../main.test";

// An act holding a draft keeps the await bodies it made pending.
// A separate click can still show its placeholder.
export const config: TestConfig = {
  steps: [
    {},
    click("load"),
    click("type"),
    settle("settleOther", "other"),
    settle("settle", "second"),
  ],
};

function click(text: string) {
  return async (document: Document) => {
    document
      .querySelectorAll("button")
      .values()
      .find((button) => button.textContent === text)!
      .click();
    // The flush's frame, then the frame a placeholder would show in.
    await new Promise(document.defaultView!.requestAnimationFrame);
    await new Promise(document.defaultView!.requestAnimationFrame);
  };
}

function settle(name: string, value: string) {
  return async (document: Document) => {
    (document.defaultView as any)[name](value);
    await new Promise(setImmediate);
  };
}
