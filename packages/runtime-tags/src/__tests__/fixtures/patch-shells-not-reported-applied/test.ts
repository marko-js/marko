import type { TestConfig } from "../../main.test";

// The shells ahead of a patch's first content show nothing, so the patch reports
// that it applied once the content has: a router scrolls and focuses the page then.
export const config: TestConfig = {
  patches: true,
  // The patched page's own response; a client render has none.
  skip_csr: true,
  steps: [
    { show: false },
    {
      patchResponse: { body: "b\n`shell;;<b>shown</b>`\n{}\n" },
      expect: ["commit", "applied", "end"],
    },
    { show: true },
  ],
};
