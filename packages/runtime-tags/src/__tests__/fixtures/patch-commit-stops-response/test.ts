import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  // The patched page's own responses; a client render has none.
  skip_csr: true,
  steps: [
    { label: "a" },
    // A flush that stops its response (a script navigating, say) leaves the
    // flushes behind it unapplied.
    {
      patchResponse: { frames: [{ stop: true }, {}] },
      expect: ["commit", "frame 1"],
    },
    // A commit that stops its response (an app canceling the URL change, say)
    // leaves all of it unapplied.
    {
      patchResponse: { frames: 1 },
      expect: ["commit"],
      commit: "stop",
    },
    // One stopped as it arrives (a newer navigation, say) never commits.
    { patchResponse: { frames: 1, held: true }, expect: [], stopped: true },
    { label: "b" },
  ],
};
