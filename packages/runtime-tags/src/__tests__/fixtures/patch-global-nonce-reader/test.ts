import type { TestConfig } from "../../main.test";

// The client `$global` holds the document's nonce, which a patch keeps (the live
// page's CSP allows only it), so its reader stays put while another key changes.
export const config: TestConfig = {
  patches: true,
  // A fresh request's document shows its own nonce.
  skip_fresh_render: true,
  steps: [
    { $global: { cspNonce: "doc", x: "a", serializedGlobals: ["x"] } },
    { $global: { cspNonce: "patch", x: "b", serializedGlobals: ["x"] } },
  ],
};
