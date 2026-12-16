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

// The same under patches, where the router's dispatch marks each handler's run: an
// `<await>` another button's handler makes pending is not the act's update.
export const config: TestConfig = {
  patches: true,
  steps: [
    {},
    click("load"),
    click("type"),
    settle("settleOther", "other"),
    settle("settle", "second"),
  ],
};
