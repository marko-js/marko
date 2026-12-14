import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A value a created `<let>` derives, joined with a `<const>` string and with the `<let>`'s alias:
// both joins derive from the `<let>` the patch fills, so neither reads an unset member.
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
