import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.getElementById("toggle")!.click();
}

export const config: TestConfig = {
  // The element parameter of the inline attribute writer is also named e.
  runtime_id: "e",
  skip_csr: true,
  steps: [{ $global: { cspNonce: "abc123" } }, toggle],
};
