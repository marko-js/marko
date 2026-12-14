import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

// The first tag switches while the second still streams its original renderer.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { show: false, title: "first", message: resolveAfter("old", 2) },
    { show: true, title: "title", message: "message" },
    wait,
    flush,
    wait,
    { show: true, title: "last", message: "new" },
  ],
};
