import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `<let>` from input picking between functions that use no scope, called in a
// static `<if>`: the patch sends both functions by registered id and fills the
// `<let>`, by which the client's `_or` picks one.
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
