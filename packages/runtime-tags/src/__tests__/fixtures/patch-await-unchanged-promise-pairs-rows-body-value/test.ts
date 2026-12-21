import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// Rows a patch pairs, each with an `<await>` no patch changes whose body declares
// a value from input: each row's copy writes it, so its effect runs again.
export const config: TestConfig = {
  patches: true,
  steps: [{ n: 1 }, wait, flush, { n: 2 }, flush, { n: 3 }, flush],
};
