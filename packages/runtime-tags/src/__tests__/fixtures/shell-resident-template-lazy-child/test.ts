import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A dynamic tag names templates, one with a lazy child.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ which: true, label: "a" }, { which: false, label: "b" }, wait],
};
