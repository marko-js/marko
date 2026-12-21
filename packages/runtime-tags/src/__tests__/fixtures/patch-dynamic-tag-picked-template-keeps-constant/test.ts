import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// The page loaded with an element that keeps nothing. The template a patch picks
// renders the content itself, so it needs the title no patch changes.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: false, note: "a" },
    { on: true, note: "b" },
    click,
    click,
    { on: true, note: "c" },
  ],
};
