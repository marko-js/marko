import type { TestConfig } from "../../main.test";

// A click switches an `<await>` in content a child renders between two input
// values, in an `<if>` on input.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ show: true, first: "a1", second: "a2" }, click, click],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button")!.click();
}
