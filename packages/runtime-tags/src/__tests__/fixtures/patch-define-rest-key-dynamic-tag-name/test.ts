import type { TestConfig } from "../../main.test";

const click = (d: Document) =>
  d.querySelector<HTMLButtonElement>("button")!.click();

// A key read through a `<define>` param's rest names a dynamic tag as the destructured key would:
// the server reads it by its own name, so a call passing a value as is leaves it unguarded.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: false, tag: "em" },
    { on: true, tag: "em" },
    click,
    { on: true, tag: "strong" },
    click,
  ],
};
