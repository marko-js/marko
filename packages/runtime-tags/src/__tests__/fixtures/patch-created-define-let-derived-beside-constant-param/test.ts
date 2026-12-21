import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `<define>` body's `<let>` from a param: a value it derives joins a param every call passes
// as a constant, so the created scope's setup computes the join from the `<let>`.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, o: "o" },
    { show: true, o: "o" },
    click,
    { show: true, o: "p" },
    { show: false, o: "p" },
    { show: true, o: "q" },
    click,
  ],
};
