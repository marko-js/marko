import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// The same where the body also reads a param the patch changes: each row's copy
// renders and writes it.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, flush, { label: "b" }, flush],
};
