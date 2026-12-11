import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A patch creates a `@catch` holding an `<await>` of the page's own state and changes the param
// a `<let>` in its body starts from: the body renders it as its one first value.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { fail: false, label: "a", promise: Promise.resolve("a") },
    wait,
    { fail: true, label: "L", promise: Promise.resolve("SECRET_b") },
    wait,
    clickInc,
    wait,
  ],
};

function clickInc(document: Document) {
  document.querySelector<HTMLButtonElement>("button.inc")!.click();
}
