import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A successful navigation restores the child after its await rejected.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: () => [
    { promise: Promise.resolve("one") },
    navigate(() => ({ promise: Promise.reject(new Error("boom")) })),
    { promise: Promise.resolve("three") },
  ],
};
