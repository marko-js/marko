import type { TestConfig } from "../../main.test";

// Two tag vars a `<define>` returns functions into, each reading the other:
// the patch analysis ends at that cycle.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, { label: "b" }, click],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
