import type { TestConfig } from "../../main.test";

// A patch can update the selected layout but cannot replace the document around it.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  expect_rejection: true,
  skip_parity: true,
  steps: [
    { shop: true, label: "Products" },
    { shop: true, label: "Cart" },
    { shop: false, label: "Articles" },
  ],
};
