import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// A spread leaves out the handler a static one after it overrides.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, { title: "b" }, click],
};
