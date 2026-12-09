import type { TestConfig } from "../../main.test";

// A `<let>` whose initial value is a function reading the `<let>`: a lazy read, which its
// initial value's sources leave out.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: [{}, click],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button")!.click();
}
