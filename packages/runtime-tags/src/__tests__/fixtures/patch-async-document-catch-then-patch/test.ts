import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A streamed document error can be replaced by a new error or a successful body.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: () => [
    { promise: Promise.reject(new Error("a")) },
    navigate(() => ({ promise: Promise.reject(new Error("b")) })),
    { promise: Promise.resolve("hi") },
  ],
};
