import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

export const config: TestConfig = {
  skip_csr: true,
  steps: [{}, flush, wait, flush, wait, flush, wait, flush, wait, click],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
