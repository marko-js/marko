import type { TestConfig } from "../../main.test";

const click = (d: Document) => d.querySelector("button")!.click();

// A child picks one of the contents its caller passes by input, and renders it
// in a dynamic tag with an attribute.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { on: true, x: "x", title: "t" },
    { on: false, x: "x", title: "t" },
    click,
    { on: true, x: "y", title: "u" },
    click,
  ],
};
