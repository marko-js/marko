import type { TestConfig } from "../../main.test";

// Tag variables read by a function in their tag's own input: through each kind
// of input, and for a template, a `<define>` and a dynamic tag.
export const config: TestConfig = {
  steps: [{ x: "a", show: true }, click],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
