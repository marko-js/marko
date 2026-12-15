import type { TestConfig } from "../../main.test";

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// A new failure replaces the error while the counter outside the try stays live.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    { fail: false, msg: "a", label: "L1" },
    { fail: true, msg: "b", label: "L2" },
    click,
    { fail: true, msg: "c", label: "L3" },
    click,
    { fail: false, msg: "d", label: "L4" },
  ],
};
