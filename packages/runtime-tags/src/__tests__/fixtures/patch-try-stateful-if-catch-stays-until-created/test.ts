import type { TestConfig } from "../../main.test";

// A successful navigation restores a caught body inside a conditional.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [
    { show: true, title: "a", data: {} },
    { show: true, title: "b", data: { label: "ok" } },
    { show: false },
    { show: true, title: "c", data: { label: "ok" } },
    { show: true, title: "d", data: {} },
    { show: true, title: "e", data: { label: "ok" } },
  ],
};
