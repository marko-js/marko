import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An effect the client queued and a patch names runs once per patch while a
// `<try>` holding another named effect is pending, and that one once it settles.
export const config: TestConfig = {
  patches: true,
  steps: [
    { title: "a" },
    clickToggle,
    { title: "b" },
    clickPend,
    { title: "c" },
    { title: "d" },
    clickSettle,
    wait,
    { title: "e" },
  ],
};

function clickToggle(document: Document) {
  document.querySelector<HTMLButtonElement>("#toggle")!.click();
}

function clickPend(document: Document) {
  document.querySelector<HTMLButtonElement>("#pend")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("#settle")!.click();
}
