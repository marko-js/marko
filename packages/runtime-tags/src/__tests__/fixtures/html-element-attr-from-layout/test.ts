import type { TestConfig } from "../../main.test";

// A full-document template cannot client-mount into a body.
function click(document: Document) {
  document.querySelector("button")!.click();
}

export const config: TestConfig = {
  skip_csr: true,
  steps: [{}, click],
};
