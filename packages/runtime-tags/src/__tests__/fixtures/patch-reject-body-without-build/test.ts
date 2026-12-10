import type { TestConfig } from "../../main.test";

// A body that does not open with the page's build line commits nothing: the
// caller loads the document.
export const config: TestConfig = {
  patches: true,
  // The patched page's own responses; a client render has none.
  skip_csr: true,
  // Debug builds warn why the patch rejected.
  skip_parity: true,
  steps: [
    { label: "a" },
    // A bare refusal of another build: no body at all.
    { patchResponse: { body: null, status: 412 }, expect: ["fail"] },
    // A redirect's 202 answer has an empty body, which ends before any build line.
    { patchResponse: { body: "", status: 202 }, expect: ["fail"] },
    // A document a request for the patch's URL reached, as a static host's 404.
    {
      patchResponse: { body: "<!doctype html>\n<p>b</p>\n" },
      expect: ["fail"],
    },
    // Another build's patch, as a static host or a cache serves it: no flush applies.
    { patchResponse: { build: "b2", frames: 1 }, expect: ["fail"] },
    // A body of another type that opens with the build line, as a route serving a
    // user's upload can answer, even one naming JavaScript in a parameter: nothing runs.
    {
      patchResponse: { frames: 1, headers: { "content-type": "text/plain" } },
      expect: ["fail"],
    },
    {
      patchResponse: {
        frames: 1,
        headers: {
          "content-type": 'application/octet-stream; name="javascript.txt"',
        },
      },
      expect: ["fail"],
    },
    // A document still streaming, no line of it ended: it fails before its body downloads.
    {
      patchResponse: {
        body: "<!doctype html><p>b",
        held: true,
        headers: { "content-type": "text/html" },
      },
      expect: ["fail"],
    },
    { label: "b" },
  ],
};
