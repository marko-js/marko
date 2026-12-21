import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// The open content shows a function's result and the name it reads. The function only
// counts as changed once the name does, so the patch writes the name first.
export const config: TestConfig = {
  patches: true,
  steps: [{ card: true, name: "Ann" }, click, { card: true, name: "Bo" }],
};
