import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// An `<await>` no patch changes holding one of client state whose body reads what
// the patch changes: the outer copy renders, and the inner copy writes it.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, flush, { label: "b" }, flush],
};
