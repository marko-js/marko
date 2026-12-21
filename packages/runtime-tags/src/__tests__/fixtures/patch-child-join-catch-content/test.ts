import type { TestConfig } from "../../main.test";

const click = (container: Document) => {
  container.querySelector<HTMLButtonElement>("button.n")!.click();
};

// The child renders the caller's content with the current values whenever it catches.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [
    { a: "x", b: "p", fail: false },
    { a: "y", b: "q", fail: true },
    click,
    { a: "z", b: "r", fail: true },
    { a: "w", b: "s", fail: false },
  ],
};
