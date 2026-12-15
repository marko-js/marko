import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A body's `<try>` throws, and its `@catch` reads the body's value: the server's
// copy renders it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  skip_fresh_render: true,
  steps: () => [
    { promise: Promise.resolve("a"), json: '{"v":1}' },
    wait,
    { promise: Promise.resolve("a"), json: "bad" },
    wait,
    clickSwap,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}
