import type { TestConfig } from "../../main.test";

// As `self-reference-let`, with the `<let>`'s own member rendered, so its signal
// has work of its own; it keeps its initial value as the other `<let>` changes.
export const config: TestConfig = {
  steps: [{ x: "a" }, click(".log"), click(".b"), click(".log")],
};

function click(selector: string) {
  return (document: Document) =>
    document.querySelector<HTMLButtonElement>(selector)!.click();
}
