import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button.inc")!.click();
}

export const config: TestConfig = {
  equivalent: false,
  steps: [{}, click, click, wait, click],
};
