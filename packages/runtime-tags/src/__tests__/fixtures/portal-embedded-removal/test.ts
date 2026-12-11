import type { TestConfig } from "../../main.test";

function removeEmbed(document: Document) {
  document.getElementById("embed-root")!.remove();
}

export const config: TestConfig = {
  embedded: true,
  skip_csr: true,
  steps: [{}, removeEmbed],
};
