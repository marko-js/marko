import type { TestConfig } from "../../main.test";

const click = (d: Document) => d.querySelector("button")!.click();

// Each row of a loop on state holds a `<let>` of input, and a click adds a row.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ v: "a", w: "1" }, click],
};
