import type { TestConfig } from "../../main.test";
// A `<define>` body's `<let>` keeps its initial function: a later input leaves
// the page's card as it was and shows another with the new label.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
  ],
};
