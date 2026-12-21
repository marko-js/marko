import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// The same through a dynamic tag, which can't see the child's marked params:
// it links the marked write for any child it renders with input.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { on: true, $global: { title: "Store" } },
    click,
    { on: true, $global: { title: "Store!" } },
    click,
  ],
};
