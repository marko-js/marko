import type { TestConfig } from "../../main.test";

const press = (d: Document) => d.querySelector("button")!.click();

// A dynamic tag's template spreads its input on an element, which only calls a function in
// it: an element's getter the function takes as a value registers no getter.
export const config: TestConfig = {
  steps: [{ show: true }, press],
};
