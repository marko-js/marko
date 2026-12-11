import type { TestConfig } from "../../main.test";

function click(id: string) {
  return (document: Document) => document.getElementById(id)!.click();
}

export const config: TestConfig = {
  steps: [{}, click("a"), click("b"), click("swap"), click("a"), click("b")],
};
