import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// The patch doesn't send the function again, whose loop value the page shows later.
export const config: TestConfig = {
  patches: true,
  steps: [{ note: "a" }, { note: "b" }, click, { note: "c" }],
};
