import type { TestConfig } from "../../main.test";

const clickDiv = (document: Document) => document.querySelector("div")!.click();
const click = (document: Document) => document.querySelector("button")!.click();

// A spread's inline handler reads input, beside an `<if>` on state that reads
// input too.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { label: "a" },
    clickDiv,
    { label: "b" },
    clickDiv,
    click,
    { label: "c" },
    clickDiv,
  ],
};
