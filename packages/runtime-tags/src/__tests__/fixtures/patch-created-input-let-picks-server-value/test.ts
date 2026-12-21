import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `<let>` from input picking between server values, read in a static `<if>`: the patch
// fills the `<let>` as plain writes it, since the values may change.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, start: true, a: "one", b: "two" },
    { show: true, start: true, a: "one", b: "two" },
    click,
    { show: true, start: false, a: "one", b: "two" },
    { show: false, start: false, a: "one", b: "two" },
    { show: true, start: false, a: "one", b: "two" },
    click,
  ],
};
