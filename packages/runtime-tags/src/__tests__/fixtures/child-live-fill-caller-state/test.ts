import type { TestConfig } from "../../main.test";

const click = (selector: string) => (document: Document) => {
  document.querySelector<HTMLButtonElement>(selector)!.click();
};

export const config: TestConfig = {
  // A client render of an unchanged input renders nothing.
  equivalent: false,
  steps: [{}, click(".show"), {}, click(".s"), {}],
};
