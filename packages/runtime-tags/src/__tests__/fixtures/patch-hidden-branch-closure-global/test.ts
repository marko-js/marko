import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    { $global: { show: false }, label: "SECRET_hidden" },
    { $global: { show: true }, label: "first" },
    toggle,
    { $global: { show: true }, label: "second" },
    toggle,
  ],
};

function toggle(document: Document) {
  document.querySelector("button")!.click();
}
