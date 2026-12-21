import type { TestConfig } from "../../main.test";
import { flush, navigate, resolveAfter } from "../../utils/resolve";

// A patch's pending entry waits behind the body the document still streams, and the body lands
// before the patch settles: the await pends again, holding the body's read of a click until then.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { msg: "a", promise: resolveAfter("one", 2) },
    navigate(
      () => ({ msg: "b", promise: resolveAfter("two", 2) }),
      () => "supersede",
    ),
    flush,
    (document: Document) => document.querySelector("button")!.click(),
    navigate(() => ({ msg: "c", promise: resolveAfter("three", 2) })),
  ],
};
