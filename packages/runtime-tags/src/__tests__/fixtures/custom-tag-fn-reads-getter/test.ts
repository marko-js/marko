import type { TestConfig } from "../../main.test";

const press = (d: Document) => d.querySelector("button")!.click();

// A function a known tag's child only calls takes an element's getter as a value, which
// only client code reads: the page registers no getter.
export const config: TestConfig = {
  steps: [{}, press],
};
