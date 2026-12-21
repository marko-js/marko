import type { TestConfig } from "../../main.test";

const globals = { $global: { n: "abc", serializedGlobals: ["n"] } };

// An explicit `nonce` from `$global` on a created branch's `<html-style>`: a
// client render sets it in setup, before the style connects (a nonce CSP checks it then).
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, label: "a", ...globals },
    { show: true, label: "b", ...globals },
  ],
};
