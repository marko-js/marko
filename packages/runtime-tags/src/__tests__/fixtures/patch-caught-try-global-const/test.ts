import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// The document caught the `<try>`, whose `@catch` reads a `<const>` of a `$global` key the page does
// not serialize: a patch changing the key updates the `@catch`, as a fresh render shows it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [
    { $global: { data: { filters: { on: false, fail: true } } } },
    navigate(() => ({
      $global: { data: { filters: { on: true, fail: true } } },
    })),
  ],
};
