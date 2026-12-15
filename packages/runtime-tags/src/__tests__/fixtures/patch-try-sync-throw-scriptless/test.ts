import type { TestConfig } from "../../main.test";

// A scriptless page loads the catch registration and can return to the body on success.
export const config: TestConfig = {
  patches: "POST",
  steps: [{ message: "ok" }, { message: "x", boom: true }, { message: "back" }],
};
