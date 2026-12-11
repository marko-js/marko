import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A second patch lands while a body an earlier flush created still awaits the client's
// promise: the body pairs, so its setup applies and its `<script>` mounts once.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    { show: true, promise: Promise.resolve("SECRET_first") },
    wait,
    { show: true, promise: Promise.resolve("SECRET_second") },
    wait,
    clickSettle,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
