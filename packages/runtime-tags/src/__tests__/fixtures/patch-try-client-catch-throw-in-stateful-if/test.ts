import type { TestConfig } from "../../main.test";

// A POST restores the body after a client error. The client condition can throw again.
export const config: TestConfig = {
  patches: "POST",
  steps: [{ data: { label: "ok" } }, { data: {} }, { data: {}, n: 1 }],
};
