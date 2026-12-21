import type { TestConfig } from "../../main.test";

function click(document: Document) {
  for (const button of document.querySelectorAll("button")) button.click();
}

// The page owns all the content reads, so nothing follows it in the patch.
export const config: TestConfig = {
  patches: true,
  steps: [{}, click, { keep: true }, click, click],
};
