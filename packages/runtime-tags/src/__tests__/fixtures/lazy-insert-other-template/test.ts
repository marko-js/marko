import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// Input shows a lazy child, and a click in another template shows one there;
// once the module loads, each child's button counts.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false },
    { show: true },
    clickOpen,
    wait,
    wait,
    clickChild,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLElement>("button.open")!.click();
}

function clickChild(document: Document) {
  for (const el of document.querySelectorAll<HTMLElement>("button.child"))
    el.click();
}
