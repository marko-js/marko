import type { TestConfig } from "../../main.test";

// The created branch's `<define>` sits in a child its caller passes server input.
export const config: TestConfig = {
  patches: true,
  steps: [
    { x: "a", show: false },
    { x: "b", show: true },
    click,
    { x: "c", show: true },
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
