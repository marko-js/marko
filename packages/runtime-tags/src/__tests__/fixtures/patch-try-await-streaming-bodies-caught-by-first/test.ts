import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

// Two `<await>` bodies the document still streams when a patch arrives: the first one's client
// state throws and the `@catch` shows; the second, landing after, applies nothing into it.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    {
      msg: "a",
      show: false,
      promise: resolveAfter(2),
      promise2: resolveAfter(4),
    },
    {
      msg: "b",
      show: true,
      promise: resolveAfter(2),
      promise2: resolveAfter(4),
    },
    wait,
    flush,
    wait,
    flush,
  ],
};
