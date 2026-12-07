import type { TestConfig } from "../../main.test";

const press = (d: Document) => d.querySelector("button")!.click();

// A function a dynamic tag's templates only call takes an element's getter as a value,
// which only client code reads: the page registers no getter.
export const config: TestConfig = {
  steps: [{ show: true }, press],
};
