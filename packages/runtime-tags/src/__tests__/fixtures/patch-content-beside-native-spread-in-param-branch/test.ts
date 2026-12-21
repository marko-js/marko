import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

export const config: TestConfig = {
  patches: true,
  steps: [
    { value: 1, show: false },
    { value: 1, show: true },
    click,
    { value: 5, show: true },
    { value: 5, show: false },
    click,
    { value: 6, show: true },
  ],
};
