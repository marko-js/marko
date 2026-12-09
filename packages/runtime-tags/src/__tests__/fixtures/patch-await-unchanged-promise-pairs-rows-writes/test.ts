import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// Rows a patch pairs, each with an `<await>` no patch changes whose body reads
// what the patch does change: each row's copy renders and writes it.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, flush, { label: "b" }, flush],
};
