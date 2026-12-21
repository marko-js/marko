import type { TestConfig } from "../../main.test";

// The page script keeps the child's input signal in debug. The module
// re-exporting it must retry when its dependency failed to load.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  stay_on_rejection: true,
  reject_load_once: ["child.mjs"],
  steps: [
    { show: false, label: "a" },
    { show: true, label: "a" },
    { show: true, label: "b" },
    click,
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
