import type { TestConfig } from "../../main.test";

function close(document: Document) {
  document.querySelector("button")!.click();
}

// The content that a picked template gives a tag it picks itself holds what the page gave it.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { on: false, note: "a" },
    { on: true, note: "b" },
    { on: true, note: "c" },
    close,
  ],
};
