import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// A child's `<await>` in paired rows whose body reads one of the params its
// promise reads: with both passed constant, each row's copy renders and writes nothing.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, flush, { label: "b" }, flush],
};
