import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [{}, count, toggle, count, toggle, count],
};

function count(document: Document) {
  document.querySelector<HTMLButtonElement>(".count")!.click();
}

function toggle(document: Document) {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
}
