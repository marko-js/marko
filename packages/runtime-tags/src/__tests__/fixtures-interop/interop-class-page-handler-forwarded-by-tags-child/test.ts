import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// Only a Tags template two levels down resumes the handler the Class page passes.
export const config: TestConfig = {
  steps: [{}, click],
};
