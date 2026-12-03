import type { TestConfig } from "../../main.test";
const click = (d: Document) => d.querySelector("button")!.click();
// Each child's `<lifecycle>` reads its function of input beside an input from
// state or input: `onUpdate` runs once per change of what it reads.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { a: "x", b: "p" },
    click,
    { a: "y", b: "p" },
    { a: "y", b: "p" },
    click,
  ],
};
