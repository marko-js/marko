import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// A draft nobody assigned shows its value, as a `<const>` does.
export const config: TestConfig = {
  steps: [{}, click, click],
};
