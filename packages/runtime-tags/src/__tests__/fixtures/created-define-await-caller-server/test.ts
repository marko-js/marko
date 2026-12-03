import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// A `<define>` body whose `<await>` takes a promise its only caller passes from
// input.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [{ show: true, p: resolveAfter("b") }, wait],
};
