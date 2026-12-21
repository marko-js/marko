import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// The outer await resolves while the inner body still waits for its own value.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    { show: true, promise: Promise.resolve("server") },
    wait,
    clickM,
    wait,
  ],
};

function clickM(document: Document) {
  document.querySelector<HTMLButtonElement>("button.m")!.click();
}
