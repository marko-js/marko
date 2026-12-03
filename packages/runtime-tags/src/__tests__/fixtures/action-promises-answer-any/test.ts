import type { TestConfig } from "../../main.test";

function click(text: string) {
  return async (document: Document) => {
    [...document.querySelectorAll("button")]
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

// Two acts hold one change: the first's answer shows the source though the last
// gets none. Alone, an act with no answer undoes to the change made before it.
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
