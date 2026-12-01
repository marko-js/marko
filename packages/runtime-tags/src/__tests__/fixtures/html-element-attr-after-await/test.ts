import type { TestConfig } from "../../main.test";
import { flush } from "../../utils/resolve";

// A full-document template cannot client-mount into a body.
function click(document: Document) {
  document.querySelector("button")!.click();
}

export const config: TestConfig = {
  skip_csr: true,
  steps: [{}, flush, click],
};
