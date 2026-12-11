import type { TestConfig } from "../../main.test";
import { flushRAF } from "../../utils/resolve";

function click(id: string) {
  return (document: Document) => document.getElementById(id)!.click();
}

export const config: TestConfig = {
  equivalent: false,
  steps: [{}, flushRAF, click("inc"), flushRAF, click("toggle"), flushRAF],
};
