import type { TestConfig } from "../../main.test";

function click(text: string) {
  return async (document: Document) => {
    [...document.querySelectorAll("button")]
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

// An act a draft shows as pending keeps every `<await>` body already shown while
// its value pends, with or without a `@placeholder`; a change outside the act that
// unlinks the draft leaves the act showing, so another await it makes pend is kept too.
export const config: TestConfig = {
  steps: [
    {},
    click("load"),
    click("type"),
    settle("settleOther", "other"),
    settle("settle", "second"),
  ],
};
