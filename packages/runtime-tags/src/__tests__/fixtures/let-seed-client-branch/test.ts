import type { TestConfig } from "../../main.test";

const click = (d: Document) => d.querySelector("button")!.click();

// Toggling an `<if>` on state off and on creates its `<let>` of input again,
// which picks an inner branch.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ v: "a", w: "1" }, click, click],
};
