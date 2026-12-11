import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

function flip(document: Document) {
  document.getElementById("flip")!.click();
}

export const config: TestConfig = {
  equivalent: false,
  skip_csr: true,
  steps: [{}, flip, flush, wait],
};
