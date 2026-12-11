import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A call passing client state renders where no patch creates it, and the child passes the
// promise to one holding the `<await>` in structure a flush creates: the body takes the
// client's value.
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
