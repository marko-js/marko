import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

// Replacing the stream with a client catch must finish the patch waiting for it.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { msg: "a", promise: resolveAfter("x", 4), second: resolveAfter("y", 6) },
    { msg: "b", promise: "x", second: "s" },
    (document: Document) => document.querySelector("button")!.click(),
    wait,
    flush,
    wait,
    flush,
  ],
};
