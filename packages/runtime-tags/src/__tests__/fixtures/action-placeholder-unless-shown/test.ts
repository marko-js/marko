import type { TestConfig } from "../../main.test";

// A new await has no previous body to keep. Later actions that show
// no pending state also show the placeholder.
export const config: TestConfig = {
  steps: [
    {},
    click("load"),
    settle("second"),
    click("quiet"),
    settle("third"),
    click("passed"),
    settle("fourth"),
  ],
};

function click(text: string) {
  return async (document: Document) => {
    document
      .querySelectorAll("button")
      .values()
      .find((button) => button.textContent === text)!
      .click();
    // The flush's frame, then the frame a placeholder shows in.
    await new Promise(document.defaultView!.requestAnimationFrame);
    await new Promise(document.defaultView!.requestAnimationFrame);
  };
}

function settle(value: string) {
  return async (document: Document) => {
    (document.defaultView as any).settle(value);
    await new Promise(setImmediate);
  };
}
