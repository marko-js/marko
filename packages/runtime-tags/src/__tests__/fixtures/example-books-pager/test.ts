import assert from "node:assert";

import type { TestConfig } from "../../main.test";

// The books pager without patches: no router answers Next, so its act ends in the
// frame with no answer, back on the page it shows.
export const config: TestConfig = {
  steps: [{ page: 1 }, next],
};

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
