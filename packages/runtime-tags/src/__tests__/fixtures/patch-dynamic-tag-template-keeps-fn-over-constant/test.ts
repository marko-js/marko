import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// The function reads the page's own names as the content calls it, so the page holds
// them wherever it holds the function.
export const config: TestConfig = {
  patches: true,
  steps: [
    { card: true, unit: "kg" },
    click,
    { card: true, unit: "lb" },
    { card: false },
    { card: true, unit: "kg" },
    click,
  ],
};
