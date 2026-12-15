import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter } from "../../utils/resolve";

// A patch creates a lazily loaded child's `<try>`: its `@placeholder` and `@catch` resolve by
// id once the child's module registers them, and a patch resolving after the catch keeps it.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: () => [
    { show: false },
    { show: true, p: Promise.resolve("a") },
    navigate(() => ({ show: true, p: rejectAfter(new Error("boom")) })),
    { show: true, p: Promise.resolve("c") },
  ],
};
