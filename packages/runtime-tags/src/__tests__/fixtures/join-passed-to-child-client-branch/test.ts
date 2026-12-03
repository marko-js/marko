import type { TestConfig } from "../../main.test";

// A `<const>` of two inputs is passed to a child, which reads it in an `<if>`
// on its state.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ a: "x", b: "1" }, click("button"), click("button")],
};

function click(selector: string) {
  return (document: Document) => {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
