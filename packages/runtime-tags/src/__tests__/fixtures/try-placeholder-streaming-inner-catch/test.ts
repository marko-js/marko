import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

export const config: TestConfig = {
  skip_csr: true,
  steps: [
    {},
    (document: Document) => document.querySelector("button")!.click(),
    wait,
    flush,
    wait,
  ],
};
