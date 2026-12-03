import type { TestConfig } from "../../main.test";

// Input switches which `<define>` the page hands a child, which spreads its
// input into its own child to render.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { a: true, label: "one" },
    { a: true, label: "two" },
    { a: false, label: "three" },
    { a: true, label: "four" },
  ],
};
