import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter } from "../../utils/resolve";

// The link handler changes the draft without calling an action.
// While the next page loads, the grid keeps showing the previous books.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to claim the act.
  skip_csr: true,
  steps: () => [
    { page: 1, status: "ready", books: Promise.resolve("page 1 books") },
    navigate(
      () => ({
        page: 2,
        status: "ready",
        books: resolveAfter("page 2 books", 2),
      }),
      named(assertHeld),
      next,
    ),
  ],
};

function next(document: Document) {
  document.querySelector("a")!.click();
}

// While the page streams, past the frame its act would end in unclaimed: the
// pager reads the next page and the grid shows the books it had.
async function assertHeld(document: Document) {
  await new Promise(document.defaultView!.requestAnimationFrame);
  assert.equal(document.querySelector("p")!.textContent, "Page 2");
  assert.equal(document.querySelector("p.status")!.textContent, "loading");
  assert.equal(document.querySelector("ul")!.textContent, "page 1 books");
}
