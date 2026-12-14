import type { TestConfig } from "../../main.test";
import { flush, rejectAfter, resolveAfter, wait } from "../../utils/resolve";

// A patch while in-order content streams rejects and the page loads the document:
// no caller installed from an effect starts one then (RESUMABILITY.md, Timing).
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => [
    { promise: rejectAfter(new Error("a"), 1) },
    { promise: resolveAfter("b", 2) },
    wait,
    flush,
  ],
};
