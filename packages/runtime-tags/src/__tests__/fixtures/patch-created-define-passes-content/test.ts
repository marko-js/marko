import type { TestConfig } from "../../main.test";

// A `<define>` body a created branch calls passes content through a child to another
// that holds it: the patch ships its shell, as no bundle registers what nothing references.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }, clickClear],
};

function clickClear(document: Document) {
  document.querySelector<HTMLButtonElement>("button")!.click();
}
