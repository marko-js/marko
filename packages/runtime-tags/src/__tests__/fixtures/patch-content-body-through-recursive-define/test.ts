import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// Content reading a `<let>` renders again at the sites of the recursive
// `<define>` it is passed to.
export const config: TestConfig = {
  patches: true,
  steps: [{ depth: 2 }, click, { depth: 1 }, click, { depth: 3 }],
};
