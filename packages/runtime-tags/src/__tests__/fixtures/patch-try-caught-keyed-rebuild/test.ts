import type { TestConfig } from "../../main.test";

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// A successful navigation restores the body for both retained and replaced row keys.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [
    { pages: [{ key: 1, title: "a" }] },
    { pages: [{ key: 1, title: "b", fail: true }] },
    { pages: [{ key: 2, title: "d" }] },
    click,
    { pages: [{ key: 3, title: "e", fail: true }] },
    { pages: [{ key: 3, title: "f", fail: true }] },
    { pages: [{ key: 3, title: "g" }] },
  ],
};
