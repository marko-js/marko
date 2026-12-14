import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A child's handler reads a param its caller passes from `$global`: no caller
// param carries it, so the call links the marked write itself.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { $global: { title: "Store" } },
    click,
    { $global: { title: "Store!" } },
    click,
  ],
};
