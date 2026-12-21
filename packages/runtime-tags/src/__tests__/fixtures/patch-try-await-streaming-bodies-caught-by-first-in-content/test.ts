import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

// Two streaming `<await>` bodies in a tag's `<try>` content, so the page links `patches/await`
// ahead of `patches/catch`: the first one's throw shows the `@catch`; the second applies nothing.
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
