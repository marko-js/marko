import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A value a created `<let>` derives, beside a `<const>` string in an intersection: the
// created scope's setup reads it, so the patch seeds it.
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
