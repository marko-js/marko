import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `<let>` with a literal value picking between string `<const>`s: the created scope's
// setup reads the `<let>`, which no client code sets there, so the patch fills it.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false },
    { show: true },
    click,
    { show: true },
    { show: false },
    { show: true },
  ],
};
