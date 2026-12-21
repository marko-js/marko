import type { TestConfig } from "../../main.test";

function increment(document: Document) {
  document.querySelector("button")!.click();
}
function toggle(document: Document) {
  document.querySelectorAll("button")[1]!.click();
}

// The caller's state stays the page's when a patch brings what the content reads beside it.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { on: false, note: "a" },
    increment,
    { on: true, note: "b" },
    toggle,
    increment,
    { on: true, note: "c" },
  ],
};
