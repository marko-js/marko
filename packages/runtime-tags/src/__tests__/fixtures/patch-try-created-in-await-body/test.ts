import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A created `<await>` body builds its `<try>` from the body's shell, with neither a
// `@catch` nor a `@placeholder` (an empty one shows nothing), and seeds its `<let>`.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    { show: true, promise: Promise.resolve("b") },
    wait,
    click,
    { show: true, promise: Promise.resolve("c") },
    wait,
  ],
};
