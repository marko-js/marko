import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// An `<await>` body a patch creates, with a `<let>` from its value picking between string
// `<const>`s.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { show: false, start: Promise.resolve(true) },
    { show: true, start: Promise.resolve(true) },
    click,
    { show: true, start: Promise.resolve(false) },
    { show: false, start: Promise.resolve(false) },
    { show: true, start: Promise.resolve(true) },
  ],
};
