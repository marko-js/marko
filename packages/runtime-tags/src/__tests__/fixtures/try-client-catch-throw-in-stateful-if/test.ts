import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [{ data: { label: "ok" } }, { data: {} }, { data: {}, n: 1 }],
};
