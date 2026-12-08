import type { TestConfig } from "../../main.test";
import { throws } from "../../utils/resolve";

// Only a resumed page holds the parsed `<div>`; the client creates the name as written.
export const config: TestConfig = {
  skip_csr: true,
  skip_optimize: true,
  steps: [
    { tag: "DIV" },
    throws((document: Document) => document.querySelector("button")!.click()),
  ],
};
