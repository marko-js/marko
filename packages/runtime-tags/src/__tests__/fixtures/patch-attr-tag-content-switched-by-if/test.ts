import type { TestConfig } from "../../main.test";

// Attribute tags under `<if>` switch the content the call hands its child, which
// renders it as handed: a patch creates the other content from its shell.
export const config: TestConfig = {
  patches: true,
  steps: [
    { x: true, name: "a" },
    { x: false, name: "b" },
    { x: true, name: "c" },
  ],
};
