import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter } from "../../utils/resolve";

// A patch creates a lazily loaded child's `<try>`: its `@placeholder` and `@catch` resolve by
// id once the child’s module registers them. A later success restores its body.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: () => [
    { show: false },
    { show: true, p: Promise.resolve("a") },
    navigate(() => ({ show: true, p: rejectAfter(new Error("boom")) })),
    { show: true, p: Promise.resolve("c") },
  ],
};
