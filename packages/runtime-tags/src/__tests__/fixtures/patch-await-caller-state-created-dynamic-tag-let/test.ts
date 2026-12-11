import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A dynamic tag the flush creates in a body it creates holds a `<let>` of the body's value
// in its content, which the client's promise settles in the run after that flush.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, tag: "section", promise: Promise.resolve("a") },
    wait,
    { show: true, tag: "section", promise: Promise.resolve("SECRET_server") },
    wait,
    clickM,
    wait,
  ],
};

function clickM(document: Document) {
  document.querySelector<HTMLButtonElement>("button.m")!.click();
}
