import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

function toggle(document: Document) {
  document.getElementById("toggle")!.click();
}

export const config: TestConfig = {
  equivalent: false,
  skip_csr: true,
  steps: [{}, toggle, toggle, flush, wait],
};
