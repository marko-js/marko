import type { TestConfig } from "../../main.test";

// Two `<let>`s whose initial values capture each other.
export const config: TestConfig = {
  equivalent: false,
  steps: [{}, click],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button")!.click();
}
