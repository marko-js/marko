import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// The function brings its loop's item, whose content the page shows later.
export const config: TestConfig = {
  patches: true,
  steps: [
    { wide: false, note: "a" },
    { wide: true, note: "b" },
    click,
    { wide: true, note: "c" },
    click,
    { wide: true, note: "d" },
    click,
  ],
};
