import type { TestConfig } from "../../main.test";

const click = (document: Document) => document.querySelector("button")!.click();

// Content a `content=` attribute renders runs its effect once, and the effect
// of the template rendering it reads that content's DOM.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ label: "a" }, click, { label: "b" }],
};
