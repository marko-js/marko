import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

// The card keeps content that gets the note's by a spread.
export const config: TestConfig = {
  patches: true,
  steps: [{ note: "a" }, { note: "b" }, toggle, { note: "c" }],
};
