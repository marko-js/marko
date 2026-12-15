import type { TestConfig } from "../../main.test";

// A scriptless page loads the catch registration and can return to the body on success.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [{ message: "ok" }, { message: "x", boom: true }, { message: "back" }],
};
