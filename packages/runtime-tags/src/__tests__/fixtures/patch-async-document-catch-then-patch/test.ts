import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A new failure replaces the streamed error. A success needs the document.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug reports why the document is needed.
  skip_parity: true,
  steps: () => [
    { promise: Promise.reject(new Error("a")) },
    navigate(() => ({ promise: Promise.reject(new Error("b")) })),
    { promise: Promise.resolve("hi") },
  ],
};
