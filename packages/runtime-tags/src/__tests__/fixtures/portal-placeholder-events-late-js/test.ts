import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

function clickBody(document: Document) {
  document.body.click();
}

export const config: TestConfig = {
  equivalent: false,
  skip_csr: true,
  entry_delay: 2,
  steps: [{}, flush, wait, clickBody],
};
