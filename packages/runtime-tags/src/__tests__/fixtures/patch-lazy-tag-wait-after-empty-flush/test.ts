import type { TestConfig } from "../../main.test";
import { release, wait } from "../../utils/resolve";

// The lazy module a flush that writes nothing names is waited on by the next
// flush, which writes into it.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  hold_load: ["child"],
  steps: [{ label: "a" }, { label: "b" }, release, wait],
};
