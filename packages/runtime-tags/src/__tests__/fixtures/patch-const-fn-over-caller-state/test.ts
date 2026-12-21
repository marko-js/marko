import type { TestConfig } from "../../main.test";

function change(document: Document) {
  document.querySelector("button")!.click();
}

// The branch a patch opens calls a function over what the caller's state passes, so the page
// sends that too.
export const config: TestConfig = {
  patches: true,
  steps: [
    { open: false },
    { open: true },
    change,
    { open: false },
    { open: true },
  ],
};
