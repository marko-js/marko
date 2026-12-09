import type { TestConfig } from "../../main.test";
import { after, flush, resolveAfter, wait } from "../../utils/resolve";

// A patch between in-order `<await>` bodies, the outer landed and the inner still
// streaming, rejects and the page loads the document.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  steps: () => [
    { outer: resolveAfter("a", 1), inner: resolveAfter("b", 2) },
    after(1),
    flush,
    { outer: resolveAfter("c", 3), inner: resolveAfter("d", 3) },
    wait,
    flush,
  ],
};
