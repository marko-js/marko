import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// Rows the flush creates in a body it creates each hold a `<let>` of the body's value, which
// the client's promise settles in the run after that flush.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, items: ["a", "b"], promise: Promise.resolve("v") },
    wait,
    {
      show: true,
      items: ["a", "b"],
      promise: Promise.resolve("SECRET_server"),
    },
    wait,
    clickM,
    wait,
  ],
};

function clickM(document: Document) {
  document.querySelector<HTMLButtonElement>("button.m")!.click();
}
