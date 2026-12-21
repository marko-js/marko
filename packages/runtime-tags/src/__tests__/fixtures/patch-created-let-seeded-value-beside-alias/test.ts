import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A value a created `<let>` derives, which a child reads, joined with the `<let>`'s alias: the
// created scope's setup computes the join, so both members come from the `<let>`'s fill.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, start: true },
    { show: true, start: true },
    click,
    { show: true, start: false },
    { show: false, start: false },
    { show: true, start: true },
    click,
  ],
};
