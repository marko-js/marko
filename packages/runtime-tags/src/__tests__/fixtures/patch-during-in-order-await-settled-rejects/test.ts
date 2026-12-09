import type { TestConfig } from "../../main.test";
import { after, flush, rejectAfter, resolveAfter } from "../../utils/resolve";

// The document's await rejected before the patch, but its `@catch` still streams:
// the patch rejects and the page loads the document.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => [
    { promise: rejectAfter(new Error("a"), 1) },
    after(1),
    { promise: resolveAfter("b", 2) },
    flush,
  ],
};
