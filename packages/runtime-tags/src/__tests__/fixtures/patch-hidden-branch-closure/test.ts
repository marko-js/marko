import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, label: "SECRET_hidden" },
    { show: true, label: "first" },
    toggle,
    { show: true, label: "second" },
    toggle,
    { show: false, label: "SECRET_later" },
    { show: true, label: "third" },
  ],
};

function toggle(document: Document) {
  document.querySelector("button")!.click();
}
