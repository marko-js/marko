import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [{}, toggle, increment, toggle, increment],
};

function toggle(document: Document) {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
}

function increment(document: Document) {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
}
