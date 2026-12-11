import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A `<try>` in a body the flush creates holds a `<script>` reading a `<let>` of the body's
// value: it mounts once as the value settles, and runs again as the `<let>` changes.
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
