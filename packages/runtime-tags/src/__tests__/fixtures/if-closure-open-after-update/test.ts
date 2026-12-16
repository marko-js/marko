import type { TestConfig } from "../../main.test";

// The first subscriber arrives on the client after the value has changed.
export const config: TestConfig = {
  steps: [{}, increment, toggle, increment, toggle, increment, toggle],
};

function increment(document: Document) {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
}

function toggle(document: Document) {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
}
