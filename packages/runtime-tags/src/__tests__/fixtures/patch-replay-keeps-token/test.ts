import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  // The replay is the patched page's; a client render has no patch to replay.
  skip_csr: true,
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
    // A replayed response (a kept one applied again, as a back/forward cache
    // does) ends with the token of its own time: the page keeps its newer one.
    {
      patchResponse: { token: "older" },
      expect: ["commit", "applied", "end"],
      replay: true,
    },
    { show: true, label: "c" },
  ],
};
