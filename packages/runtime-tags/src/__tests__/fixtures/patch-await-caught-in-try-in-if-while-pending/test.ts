import type { TestConfig } from "../../main.test";
import { after, flush, rejectAfter, resolveAfter } from "../../utils/resolve";

// Behind a `@placeholder` the document's effects ran, so patches apply while its body
// streams, before and after its await rejects, and its `<try>` keeps the `@catch`.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { promise: rejectAfter(new Error("a"), 1) },
    { promise: resolveAfter("b", 2) },
    after(1),
    { promise: resolveAfter("c", 3) },
    flush,
    { promise: resolveAfter("d", 4) },
  ],
};
