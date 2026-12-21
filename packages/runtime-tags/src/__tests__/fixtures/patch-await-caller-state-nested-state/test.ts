import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// An `<await>` of caller state holding one of the child's own state whose body
// reads a param the patch changes: the inner copy writes it, so the outer renders.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, flush, { label: "b" }, wait, flush],
};
