import type { TestConfig } from "../../main.test";

// The client creates the returned button and keeps its count through a patch.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }, increment, { show: true }],
};

function increment(document: Document) {
  document.querySelector("button")!.click();
}
