import type { TestConfig } from "../../main.test";

const click = (d: Document) =>
  d.querySelector<HTMLButtonElement>("button")!.click();

// A `<define>` holding state renders through a `<const>` as a dynamic tag, with
// params from input.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: true, label: "a" },
    { show: true, label: "b" },
    click,
    { show: false, label: "c" },
    click,
  ],
};
