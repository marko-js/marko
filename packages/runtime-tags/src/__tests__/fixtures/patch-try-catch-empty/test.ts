import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter, resolveAfter } from "../../utils/resolve";

// A GET keeps the empty catch until the server body succeeds.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug reports why the document is needed.
  skip_parity: true,
  steps: () => [
    { promise: Promise.resolve("hi") },
    navigate(() => ({ promise: rejectAfter(new Error("boom")) })),
    navigate(() => ({ promise: resolveAfter("back") })),
  ],
};
