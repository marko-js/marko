import type { TestConfig } from "../../main.test";

function bump(document: Document) {
  document.querySelector("button")!.click();
}

// The Class component hydrates though no Tags template on the page resumes.
export const config: TestConfig = {
  steps: [{}, bump, bump],
};
