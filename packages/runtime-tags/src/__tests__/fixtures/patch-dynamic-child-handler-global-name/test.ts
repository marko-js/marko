import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// The same with a dynamic tag name the patch also fills.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { $global: { on: true, title: "Store" } },
    click,
    { $global: { on: true, title: "Store!" } },
    click,
  ],
};
