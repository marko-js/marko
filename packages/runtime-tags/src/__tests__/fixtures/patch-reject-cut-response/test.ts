import type { TestConfig } from "../../main.test";

// A response cut after its first flush (its body errors, or ends inside the
// next flush) fails the patch, applying nothing past that flush.
export const config: TestConfig = {
  patches: true,
  // The patched page's own responses; a client render has none.
  skip_csr: true,
  // Debug builds warn why the patch rejected.
  skip_parity: true,
  steps: [
    { label: "a" },
    {
      patchResponse: { frames: 1, error: true },
      expect: ["commit", "frame 1", "applied", "fail"],
    },
    {
      patchResponse: { frames: 1, cut: true },
      expect: ["commit", "frame 1", "applied", "fail"],
    },
    { label: "b" },
  ],
};
