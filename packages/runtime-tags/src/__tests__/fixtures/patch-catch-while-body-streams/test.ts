import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

// A patch catches a `<try>` whose body still streams behind its stateful
// `@placeholder`: the body landing later leaves the `@catch`.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { $global: { fail: false, promise: resolveAfter("x", 2) } },
    { $global: { fail: true } },
    wait,
    flush,
  ],
};
