import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// An `<await>` no patch changes holding one a patch changes, whose body reads
// nothing: its copy renders, so the inner promise's rejection reaches its `@catch`.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [{ fail: false }, wait, flush, { fail: true }, wait, flush],
};
