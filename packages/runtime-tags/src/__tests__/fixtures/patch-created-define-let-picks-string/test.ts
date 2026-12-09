import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `<define>` body a patch creates, with a `<let>` from its param picking between string
// `<const>`s.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, start: true },
    { show: true, start: true },
    click,
    { show: true, start: false },
    { show: false, start: false },
    { show: true, start: true },
  ],
};
