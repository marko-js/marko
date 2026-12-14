import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `<let>` from input picking between object `<const>`s, read in a static `<if>`: the
// created scope's setup derives the pick from the `<let>`, which the patch fills.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, start: true },
    { show: true, start: true },
    click,
    { show: true, start: false },
    { show: false, start: false },
    { show: true, start: false },
    click,
  ],
};
