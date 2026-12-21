import type { TestConfig } from "../../main.test";

// A scriptless page loads the catch registration and can return to the body on success.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [{ message: "ok" }, { message: "x", boom: true }, { message: "back" }],
};
