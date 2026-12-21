import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A failed POST can throw before it sends a shell. A GET then restores the body.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: ["POST", "GET"],
  steps: [
    { message: "ok" },
    click,
    { message: "x", boom: true },
    click,
    { message: "back" },
  ],
};
