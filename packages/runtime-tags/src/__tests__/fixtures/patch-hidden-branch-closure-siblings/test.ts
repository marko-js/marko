import type { TestConfig } from "../../main.test";

// Either branch can be the first to need the label.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, other: true, label: "first" },
    toggle,
    toggle,
    { show: false, other: true, label: "second" },
    toggle,
    { show: true, other: false, label: "third" },
  ],
};

function toggle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.b")!.click();
}
