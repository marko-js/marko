import type { TestConfig } from "../../main.test";

// The old catch would throw if it read the successful response's input.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [
    { result: "", message: "retry" },
    { result: "ready", message: "" },
    { result: "", message: "" },
    { result: "back", message: "" },
  ],
};
