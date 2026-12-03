import type { TestConfig } from "../../main.test";

// An `<if>` that input shows holds a `<let>` initialized from an assigned
// `<let>`, which picks an inner branch.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, a: "a", b: 1 },
    { show: true, a: "b", b: 2 },
    click,
    { show: true, a: "c", b: 3 },
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
