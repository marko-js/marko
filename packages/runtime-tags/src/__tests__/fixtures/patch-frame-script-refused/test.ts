import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  // The patched page's own flushes; a client render has none.
  skip_csr: true,
  // Debug builds warn why the patch rejected.
  skip_parity: true,
  steps: [
    { label: "a", $global: { cspNonce: "doc" } },
    { label: "b" },
    // A flush runs as a script with the document's nonce: one the page refuses, as its CSP
    // would, fails the patch and the caller loads the document. Debug names the nonce to allow.
    {
      patchResponse: { frames: 1 },
      expect: ["commit", "fail"],
      refuseScripts: true,
    },
    { label: "c" },
  ],
};
