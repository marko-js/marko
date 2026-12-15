import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `@catch` a patch creates, with a `<let>` from input picking between string `<const>`s.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { start: true },
    { error: new Error("SHOWN_x"), start: true },
    click,
    { error: new Error("SHOWN_y"), start: false },
  ],
};
