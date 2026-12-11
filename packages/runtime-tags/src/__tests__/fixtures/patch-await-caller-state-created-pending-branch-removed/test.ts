import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A later patch removes an `<if>` inside a body an earlier flush created, while the client's
// promise still holds the body detached: its `<script>` never mounts.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, flag: true, promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    { show: true, flag: true, promise: Promise.resolve("SECRET_first") },
    wait,
    { show: true, flag: false, promise: Promise.resolve("SECRET_second") },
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
