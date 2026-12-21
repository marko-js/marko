import type { TestConfig } from "../../main.test";

// The element stays while the content it is given changes.
export const config: TestConfig = {
  patches: true,
  steps: [
    { tag: "p", text: "a" },
    { tag: "p", text: "b", long: true },
    { tag: "p", text: "" },
    { tag: "p", text: "c" },
    { tag: "div", text: "d", long: true },
  ],
};
