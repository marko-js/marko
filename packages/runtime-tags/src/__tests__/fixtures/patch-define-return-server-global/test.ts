import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [{ $global: { name: "Ada" } }, { $global: { name: "Bea" } }],
};
