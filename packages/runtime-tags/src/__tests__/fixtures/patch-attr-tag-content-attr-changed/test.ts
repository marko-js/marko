import type { TestConfig } from "../../main.test";

// An attribute tag whose attribute a patch changes hands its child the content anew,
// which the child renders as handed: the patch names the content by its shell.
export const config: TestConfig = {
  patches: true,
  steps: [
    { y: 1, name: "a" },
    { y: 2, name: "a" },
    { y: 2, name: "b" },
  ],
};
