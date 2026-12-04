import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A `<let>` in an `<await>` body whose initial value reads another `<let>` and
// a function reading the `<let>` itself.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [{ promise: Promise.resolve("a") }, wait, click],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
