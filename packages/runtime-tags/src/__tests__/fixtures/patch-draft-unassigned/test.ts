import type { TestConfig } from "../../main.test";

// A draft nothing assigns takes each value a patch sends, as a `<const>` does.
export const config: TestConfig = {
  patches: true,
  steps: [{ x: "one" }, { x: "two" }],
};
