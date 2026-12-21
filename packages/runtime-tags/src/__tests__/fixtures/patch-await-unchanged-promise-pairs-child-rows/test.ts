import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// A child's `<await>` in rows a patch pairs, of a promise its caller passes
// constant: each row's copy renders paired and writes nothing, so its row patch stays empty.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, flush, { label: "b" }, flush],
};
