import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

function next(document: Document) {
  document.querySelector<HTMLElement>("a.next")!.click();
}

function fifty(document: Document) {
  document.querySelector("button")!.click();
}

async function top(document: Document) {
  document.querySelector<HTMLElement>("a.top")!.click();
  await new Promise(document.defaultView!.requestAnimationFrame);
}

// A plain handler on a link a navigation starts from changes the draft in that
// navigation's act, so the page it brings shows; on a link no navigation
// follows, or a button, the change is outside any act and keeps.
export const config: TestConfig = {
  patches: true,
  steps: [
    { page: 1 },
    navigate({ page: 5 }, undefined, next),
    top,
    { page: 7 },
    fifty,
    { page: 8 },
  ],
};
