import type { TestConfig } from "../../main.test";

// The last act to change the draft releases it. Any answer restores its source.
// Without an answer, the previous edit returns.
export const config: TestConfig = {
  steps: [
    {},
    click("type"),
    click("b"),
    click("c"),
    settle(0, "resolve"),
    settle(1, "reject"),
    click("type"),
    click("b"),
    settle(2, "reject"),
  ],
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

function settle(index: number, how: "resolve" | "reject") {
  return async (document: Document) => {
    (document.defaultView as any).settles[index][how](new Error("refused"));
    await new Promise(setImmediate);
  };
}
