import type { TestConfig } from "../../main.test";

// The draft follows the page's count until assigned. No patch fills it.
export const config: TestConfig = {
  patches: true,
  steps: [
    {},
    change,
    function edit(document: Document) {
      document.querySelector<HTMLButtonElement>("button + button")!.click();
    },
    change,
  ],
};

function change(document: Document) {
  document.querySelector("button")!.click();
}
