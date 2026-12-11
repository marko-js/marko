import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A row the flush creates holds an `<await>` whose body's `<try>` holds a `<let>` of its
// value, which the client's promise settles in the run after that flush.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { items: ["a"], promise: Promise.resolve("a") },
    wait,
    { items: ["a", "b"], promise: Promise.resolve("SECRET_server") },
    wait,
    clickM,
    wait,
  ],
};

function clickM(document: Document) {
  document.querySelector<HTMLButtonElement>('button.m[data-item="b"]')!.click();
}
