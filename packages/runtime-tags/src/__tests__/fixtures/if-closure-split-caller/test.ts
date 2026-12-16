import type { TestConfig } from "../../main.test";

// Only the second call can open after resume.
export const config: TestConfig = {
  steps: [{}, click],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>(".show")!.click();
}
