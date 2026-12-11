import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// A body's `<let>` settles a nested body in a server `<if>`; a later patch creates a `@catch`
// whose body's `<let>` starts from the label that patch changed.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, fail: false, label: "a", promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    navigate(() => ({
      show: true,
      fail: false,
      label: "L",
      promise: Promise.resolve("SECRET_b"),
    })),
    wait,
    clickSettle,
    wait,
    navigate(() => ({
      show: true,
      fail: true,
      label: "M",
      promise: Promise.resolve("SECRET_c"),
    })),
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
