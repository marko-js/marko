import type { TestConfig } from "../../main.test";
import { after, flush, throws, wait } from "../../utils/resolve";

// The document lands before the client rejects. The body must still resume.
export const config: TestConfig = {
  skip_csr: true,
  steps: [
    {},
    (document: Document) => document.querySelector("button")!.click(),
    after(1),
    flush,
    throws(() => wait()),
    (document: Document) => document.querySelectorAll("button")[1]!.click(),
    wait,
  ],
};
