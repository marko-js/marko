import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// `@catch` content reading a `$global`-derived value: the derivation
// delivers as a fill each flush, so the catch UI renders the rejecting
// patch's brand, not the initial render's.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [
    {
      promise: Promise.resolve("ok"),
      $global: { brand: "acme", serializedGlobals: ["brand"] },
    },
    navigate(() => ({
      promise: Promise.reject(new Error("boom")),
      $global: { brand: "bmce", serializedGlobals: ["brand"] },
    })),
  ],
};
