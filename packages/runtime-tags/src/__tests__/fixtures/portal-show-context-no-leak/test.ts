import type { TestConfig } from "../../main.test";

function close(document: Document) {
  document.getElementById("close")!.click();
}

export const config: TestConfig = {
  skip_csr: true,
  steps: [{}, close],
};
