import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// An `<await>` no patch changes holding one a patch changes, whose body reads
// nothing: its copy renders, so the inner promise's rejection reaches its `@catch`.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [{ fail: false }, wait, flush, { fail: true }, wait, flush],
};
