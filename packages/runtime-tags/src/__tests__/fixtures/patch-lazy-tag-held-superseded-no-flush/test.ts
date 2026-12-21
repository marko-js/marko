import type { TestConfig } from "../../main.test";
import { release, wait } from "../../utils/resolve";

// A flush held for a lazy module is superseded by a response that brings no flush:
// when the module lands, nothing of the stopped response applies or reports.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  // The patched page's own response; a client render has none.
  skip_csr: true,
  hold_load: ["child"],
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
    { patchResponse: {}, expect: ["commit", "end"] },
    release,
    wait,
  ],
};
