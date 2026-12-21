import type { TestConfig } from "../../main.test";

// A local tag and a direct alias both render the returned button. Its label
// comes from the patch even when the returned value selects the branch.
function clickButtons(document: Document) {
  for (const button of document.querySelectorAll("button")) button.click();
}

export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
    clickButtons,
    { show: true, label: "c" },
    clickButtons,
    { show: false, label: "d" },
    { show: true, label: "e" },
    clickButtons,
  ],
};
