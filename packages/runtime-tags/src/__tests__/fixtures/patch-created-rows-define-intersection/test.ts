import type { TestConfig } from "../../main.test";

// The `<define>` renders in loop rows, one of which a patch adds.
export const config: TestConfig = {
  patches: true,
  steps: [
    { x: "a", items: [{ id: "p" }] },
    { x: "b", items: [{ id: "p" }, { id: "q" }] },
    click,
    { x: "c", items: [{ id: "p" }, { id: "q" }] },
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
