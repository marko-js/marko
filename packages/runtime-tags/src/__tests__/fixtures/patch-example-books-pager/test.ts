import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

function next(document: Document) {
  document.querySelector("a")!.click();
}

function shows(page: number) {
  return named(async function assertShown(document: Document) {
    // The patch ends once its body has, some tasks after its last flush applied.
    const p = document.querySelector("p")!;
    for (let i = 100; i-- && p.className;) {
      await new Promise(setImmediate);
    }
    assert.equal(p.className, "");
    assert.equal(p.textContent, `Page ${page}`);
    assert.equal(
      document.querySelector("a")!.getAttribute("href"),
      `?page=${page + 1}`,
    );
  });
}

// The books pager under patches: each Next's navigation claims its act, and the
// page it brings is the source the draft shows.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to claim the act.
  skip_csr: true,
  steps: [
    { page: 1 },
    navigate({ page: 2 }, undefined, next),
    shows(2),
    navigate({ page: 3 }, undefined, next),
    shows(3),
  ],
};
