import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// A body the flush creates mounts each `<script>` once, after its text is final, though the
// client settled it before the server's copy: one reading its value runs again as that changes.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    navigate(slowCopy),
    wait,
    clickSwap,
    wait,
  ],
};

function slowCopy() {
  return { show: true, promise: resolveAfter("SECRET_server") };
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}
