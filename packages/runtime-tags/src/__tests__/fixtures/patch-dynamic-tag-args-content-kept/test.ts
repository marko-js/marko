import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

// Beside arguments, the content comes in the last one.
export const config: TestConfig = {
  patches: true,
  steps: [{ note: "a" }, { note: "b" }, toggle, { note: "c" }],
};
