import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.getElementById("toggle")!.click();
}

export const config: TestConfig = {
  skip_csr: true,
  steps: [{ $global: { cspNonce: "abc123" } }, toggle],
};
