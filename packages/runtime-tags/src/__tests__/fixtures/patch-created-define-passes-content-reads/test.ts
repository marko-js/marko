import type { TestConfig } from "../../main.test";

// Content a `<define>` body a created branch calls passes to a child reads the input, the
// body's param and its own state: the patch creates it from its shell, then keeps it current.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, x: "a", n: 1 },
    { show: true, x: "b", n: 2 },
    clickCount,
    { show: true, x: "c", n: 3 },
  ],
};

function clickCount(document: Document) {
  document.querySelector<HTMLButtonElement>("button")!.click();
}
