import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` nested in a body the flush creates holds `<let>`s of its own value and of the
// body's, which the client's promises settle in runs after that flush.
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
