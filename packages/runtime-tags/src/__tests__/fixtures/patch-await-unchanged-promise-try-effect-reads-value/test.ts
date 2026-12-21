import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// Rows a patch pairs, with `<await>`s no patch changes whose `<try>` holds an effect: one
// reading only the value doesn't re-run; one reading a param too re-runs as it changes.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, wait, { label: "b" }, wait],
};
