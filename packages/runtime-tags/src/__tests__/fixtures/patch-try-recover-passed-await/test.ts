import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter, resolveAfter } from "../../utils/resolve";

function shows(expected: string) {
  return (doc: Document) =>
    assert.equal(doc.querySelector("p, em")?.textContent, expected);
}

// A passed await body can be created even when this response pairs its caller.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: () => [
    { page: "a", promise: Promise.resolve("ready") },
    navigate(() => ({ page: "b", promise: rejectAfter(new Error("first")) })),
    shows("first"),
    navigate(() => ({ page: "c", promise: rejectAfter(new Error("again")) })),
    shows("again"),
    navigate(() => ({ page: "d", promise: resolveAfter("done") })),
    shows("done"),
  ],
};
