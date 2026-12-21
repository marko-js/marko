import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

export const config: TestConfig = {
  skip_csr: true, // Client rendering inserts the pending body before the rejection.
  steps: [{}, wait, (doc: Document) => doc.querySelector("button")!.click()],
};
