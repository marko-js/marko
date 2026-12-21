import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

// A spread hands the card content under another name than `content`.
export const config: TestConfig = {
  patches: true,
  steps: [{ note: "a" }, { note: "b" }, toggle, { note: "c" }],
};
