import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

// Content with a loop's values is new in each patch, so what shows it renders it again.
export const config: TestConfig = {
  patches: true,
  steps: [
    { labels: ["a", "b"] },
    { labels: ["c", "d", "e"] },
    toggle,
    { labels: ["f"] },
    toggle,
  ],
};
