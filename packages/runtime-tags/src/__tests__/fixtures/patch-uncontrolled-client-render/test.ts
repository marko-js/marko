import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// A field keeps what it shows through a patch's new default and a client render's after it.
export const config: TestConfig = {
  patches: true,
  compare_defaults: true,
  steps: [{ q: "a" }, { q: "b" }, click],
};
