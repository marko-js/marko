import type { TestConfig } from "../../main.test";

// Custom tag variables assigned by a function in their own tag's attributes:
// one with `+=`, and destructured parts through their change handler.
export const config: TestConfig = {
  steps: [{}, click(0), click(1), click(2)],
};

function click(index: number) {
  return (document: Document) =>
    document.querySelectorAll("button")[index].click();
}
