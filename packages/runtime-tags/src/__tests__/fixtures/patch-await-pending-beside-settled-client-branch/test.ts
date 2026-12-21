import type { TestConfig } from "../../main.test";
import { resolveAfter } from "../../utils/resolve";

// An `<await>` settled at once beside a pending one leaves the pending body's
// client branch its values.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { note: "a", v: resolveAfter("x"), w: "w1" },
    { note: "b", v: resolveAfter("y"), w: "w2" },
  ],
};
