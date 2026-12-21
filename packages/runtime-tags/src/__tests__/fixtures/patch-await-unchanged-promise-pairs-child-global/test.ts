import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

const globals = (suffix: string) => ({
  $global: { suffix, serializedGlobals: ["suffix"] },
});

// A child's `<await>` in paired rows, of a promise its caller passes constant,
// whose body reads it with `$global`: each row's copy renders and writes it.
export const config: TestConfig = {
  patches: true,
  steps: [globals("a"), wait, flush, globals("b"), flush],
};
