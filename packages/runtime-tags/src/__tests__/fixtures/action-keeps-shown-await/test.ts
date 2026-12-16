import type { TestConfig } from "../../main.test";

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

// An act a draft shows as pending keeps every `<await>` body its own update made
// pending, with or without a `@placeholder`. An `<await>` another button's handler
// makes pending meanwhile is not the act's update: it shows the placeholder.
export const config: TestConfig = {
  steps: [
    {},
    click("load"),
    click("type"),
    settle("settleOther", "other"),
    settle("settle", "second"),
  ],
};
