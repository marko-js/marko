import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A `<try>` in a body the flush creates under a `@placeholder` holds a `<let>` of the body's
// value, which the client's promise settles in the run after that flush.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    { show: true, promise: Promise.resolve("SECRET_server") },
    wait,
    clickM,
    wait,
  ],
};

function clickM(document: Document) {
  document.querySelector<HTMLButtonElement>("button.m")!.click();
}
