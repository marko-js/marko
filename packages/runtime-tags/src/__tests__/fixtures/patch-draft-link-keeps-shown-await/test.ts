import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter } from "../../utils/resolve";

function next(document: Document) {
  document.querySelector("a")!.click();
}

// While the page streams, past the frame its act would end in unclaimed: the
// pager reads the next page and the grid shows the books it had.
const holds = named(async function assertHeld(document: Document) {
  await new Promise(document.defaultView!.requestAnimationFrame);
  assert.equal(document.querySelector("p")!.textContent, "Page 2");
  assert.equal(document.querySelector("p.status")!.textContent, "loading");
  assert.equal(document.querySelector("ul")!.textContent, "page 1 books");
});

// The books pager with no `<action>`: the link's plain handler changes the draft
// in the act the router opens and the navigation claims, which shows it pending,
// so the grid already shown stays while the next page's books load.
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
      holds,
      next,
    ),
  ],
};
