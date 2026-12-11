import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

function toggle(document: Document) {
  document.getElementById("on")!.click();
}

export const config: TestConfig = {
  equivalent: false,
  skip_csr: true,
  steps: [{}, toggle, flush, flush, wait],
};
