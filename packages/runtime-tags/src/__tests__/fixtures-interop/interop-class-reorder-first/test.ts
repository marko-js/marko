import type { TestConfig } from "../../main.test";
import { after, flush, named, wait } from "../../utils/resolve";

function click(document: Document) {
  for (const button of document.querySelectorAll("button")) button.click();
}

function assertCountersUpdated(document: Document) {
  const buttons = document.querySelectorAll("button");
  if (buttons.length !== 2) throw new Error("Missing counter");
  for (const button of buttons) {
    if (button.textContent !== "1") throw new Error("Inert counter");
  }
}

export const config: TestConfig = {
  skip_csr: true,
  equivalent: false,
  steps: [
    {},
    flush,
    after(1),
    flush,
    wait,
    click,
    named(assertCountersUpdated),
  ],
};
