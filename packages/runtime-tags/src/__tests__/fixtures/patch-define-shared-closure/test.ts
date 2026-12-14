import type { TestConfig } from "../../main.test";

function click(document: Document) {
  for (const button of document.querySelectorAll("button")) button.click();
}

export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, click, { show: true }, click, { show: false }],
};
