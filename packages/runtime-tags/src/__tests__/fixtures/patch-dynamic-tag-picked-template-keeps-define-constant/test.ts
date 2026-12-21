import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// The page loaded with a template that keeps nothing. The one a patch picks renders
// the content itself, so it needs the page's own list and function, which never change.
export const config: TestConfig = {
  patches: true,
  steps: [{ card: false }, { card: true }, click, { card: true }, click, click],
};
