import type { TestConfig } from "../../main.test";
import { flush, named, wait } from "../../utils/resolve";

// Removing the held branch must let the later batch resume.
export const config: TestConfig = {
  steps: [
    {},
    wait,
    flush,
    wait,
    update,
    hide,
    flush,
    wait,
    named(assertChannelDrained),
    click,
  ],
  skip_csr: true,
};

function update(document: Document) {
  document.querySelector<HTMLButtonElement>(".tick")!.click();
}

function hide(document: Document) {
  document.querySelector<HTMLButtonElement>(".hide")!.click();
}

function assertChannelDrained(document: Document) {
  if ((document.defaultView as any).M._.m) throw new Error("Blocked channel");
}

function click(document: Document) {
  document.querySelector<HTMLButtonElement>(".streamed")!.click();
}
