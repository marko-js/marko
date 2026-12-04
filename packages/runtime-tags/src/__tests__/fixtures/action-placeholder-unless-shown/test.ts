import type { TestConfig } from "../../main.test";

function click(text: string) {
  return async (document: Document) => {
    [...document.querySelectorAll("button")]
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

// A `@placeholder` still shows for an act that shows no pending state (no draft, no
// rendered `.pending`), and for an `<await>` whose body the act's update creates.
export const config: TestConfig = {
  steps: [{}, click("quiet"), settle("second"), click("load"), settle("third")],
};
