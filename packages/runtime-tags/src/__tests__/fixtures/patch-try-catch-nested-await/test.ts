import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A response that settles both awaits restores the body after the outer await rejected.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: () => [
    { a: Promise.resolve("a1"), b: Promise.resolve("b1") },
    navigate(() => ({
      a: Promise.reject(new Error("boom")),
      b: Promise.resolve("b2"),
    })),
    { a: Promise.resolve("a3"), b: Promise.resolve("b3") },
  ],
};
