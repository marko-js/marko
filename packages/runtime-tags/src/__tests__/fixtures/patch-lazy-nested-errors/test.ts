import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";
export const config: TestConfig = {
  patches: true,
  skip_csr: true, // A client update keeps the previous catch.
  steps: [
    { n: 0 },
    wait,
    (doc: Document) => doc.querySelector("button")!.click(),
    { n: 1 },
    wait,
  ],
};
