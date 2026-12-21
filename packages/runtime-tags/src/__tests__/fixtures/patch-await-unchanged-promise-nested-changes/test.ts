import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// An `<await>` no patch changes holding one a patch does: its copy renders
// so the inner one's pending body takes the new value.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, flush, { label: "b" }, wait, flush],
};
