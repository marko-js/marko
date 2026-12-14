import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

// A patch reaching an `<await>` body the document still streams applies it as it lands; client
// state that body's patch creates throws there, and the inner `@catch` shows, as in a client render.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { msg: "a", show: false, promise: resolveAfter(2) },
    { msg: "b", show: true, promise: resolveAfter(2) },
    wait,
    flush,
  ],
};
