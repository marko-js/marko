import assert from "node:assert";

import type { TestConfig } from "../../main.test";

// The link is read before its act's change renders: it asks for the next page.
async function next(document: Document) {
  const link = document.querySelector("a")!;
  let followed: string | undefined;
  link.addEventListener("click", () => (followed = link.getAttribute("href")!));
  link.click();
  assert.equal(followed, "?page=2");
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

function restore(document: Document) {
  const window = document.defaultView!;
  window.dispatchEvent(
    new window.PageTransitionEvent("pageshow", { persisted: true }),
  );
}

// The books pager without patches: Next shows its page and the link past it
// while the page loads; a back/forward restore shows the page it left.
export const config: TestConfig = {
  steps: [{ page: 1 }, next, restore],
};
