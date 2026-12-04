import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter } from "../../utils/resolve";

function next(document: Document) {
  document.querySelector("a")!.click();
}

// The books pager with no `<action>`: the link's plain handler changes the draft
// in the act the router opens, which shows it pending, so the grid already shown
// stays while the next page's books load, and the pager reads the next page.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to claim the act.
  skip_csr: true,
  steps: () => [
    { page: 1, books: Promise.resolve("page 1 books") },
    navigate(
      () => ({ page: 2, books: resolveAfter("page 2 books", 2) }),
      undefined,
      next,
    ),
  ],
};
