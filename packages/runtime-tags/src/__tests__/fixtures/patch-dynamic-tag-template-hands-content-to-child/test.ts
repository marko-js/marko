import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// The template keeps the content in its own child, whose scope a page would write it to.
export const config: TestConfig = {
  patches: true,
  steps: [{ note: "a" }, { note: "b" }, click, { note: "c" }],
};
