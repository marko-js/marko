import type { TestConfig } from "../../main.test";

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

// A `@placeholder` still shows for an `<await>` whose body the act's update
// creates, and, once that act ended, for acts that show no pending state: no
// draft and no `pending` read, also where the action is passed on.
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
