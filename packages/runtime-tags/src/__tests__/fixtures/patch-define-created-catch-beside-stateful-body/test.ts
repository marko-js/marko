import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// The catch calls the definition with the latest label each time the body fails.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [
    { fail: false, label: "a" },
    { fail: true, label: "b" },
    click,
    { fail: true, label: "c" },
    { fail: true, label: "e" },
    { fail: false, label: "d" },
  ],
};
