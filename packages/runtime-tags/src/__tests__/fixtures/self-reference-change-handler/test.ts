import type { TestConfig } from "../../main.test";

// A controlled `<let>` whose change handler reads the `<let>` itself; it follows
// the value it is given.
export const config: TestConfig = {
  steps: [{ x: "a" }, click(".set"), click(".x"), click(".set")],
};

function click(selector: string) {
  return (document: Document) =>
    document.querySelector<HTMLButtonElement>(selector)!.click();
}
