import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

// The card keeps the frame's content, which renders the note's: what both read is sent.
export const config: TestConfig = {
  patches: true,
  steps: [
    { framed: true, note: "a" },
    { framed: true, note: "b" },
    toggle,
    { framed: true, note: "c" },
    { framed: false, note: "d" },
    { framed: true, note: "e" },
    toggle,
  ],
};
