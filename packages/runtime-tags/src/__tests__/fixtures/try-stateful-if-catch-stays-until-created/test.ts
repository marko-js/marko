import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: true, title: "a", data: {} },
    { show: true, title: "b", data: { label: "ok" } },
    { show: false },
    { show: true, title: "c", data: { label: "ok" } },
    { show: true, title: "d", data: {} },
    { show: true, title: "e", data: { label: "ok" } },
  ],
};
