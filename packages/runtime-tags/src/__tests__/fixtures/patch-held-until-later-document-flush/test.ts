import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

// A patch while a `<try>`'s body streams is held until the document's reorders land, which
// come in two flushes; the steps deliver one, and the document keeps streaming after them.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { a: resolveAfter("a", 1), b: resolveAfter("x", 2) },
    { a: resolveAfter("b", 3), b: resolveAfter("y", 4) },
    wait,
    flush,
    wait,
  ],
};
