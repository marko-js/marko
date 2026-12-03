import type { TestConfig } from "../../main.test";

// Two tags' markup arrives in one chunk, which one script moves.
export const config: TestConfig = {
  steps: [{}, save],
};

function save(document: Document) {
  document.querySelector("button")!.click();
}
