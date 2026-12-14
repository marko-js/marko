import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// No patch changes the promise, and the body's only write is the `<const>` its
// handler reads: the patch still writes it, so a later click reads the new value.
export const config: TestConfig = {
  patches: true,
  steps: [{ n: 1 }, click, { n: 2 }, click],
};
