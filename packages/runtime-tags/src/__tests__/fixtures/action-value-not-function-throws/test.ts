import type { TestConfig } from "../../main.test";
import { throws } from "../../utils/resolve";

// A `value=` the template can't show to be a function is checked as it is called.
export const config: TestConfig = {
  skip_optimize: true,
  steps: [
    { fn: "nope" },
    throws((document: Document) => document.querySelector("button")!.click()),
  ],
};
