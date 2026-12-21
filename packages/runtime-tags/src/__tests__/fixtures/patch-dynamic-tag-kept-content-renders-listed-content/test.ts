import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

// The card keeps content that finds the note's in a list.
export const config: TestConfig = {
  patches: true,
  steps: [
    { framed: true, note: "a" },
    { framed: true, note: "b" },
    toggle,
    { framed: true, note: "c" },
  ],
};
