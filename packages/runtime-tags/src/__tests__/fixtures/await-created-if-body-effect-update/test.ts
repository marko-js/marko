import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` in an `<if>` that input shows, with an `<if>` on state in its
// body: the body's effect runs again only when input changes the value.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, label: "a" },
    clickOpen,
    wait,
    { show: true, label: "b" },
    wait,
    wait,
    clickOpen,
    wait,
    clickOpen,
    wait,
    { show: true, label: "c" },
    wait,
    wait,
    clickOpen,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLElement>("button.open")!.click();
}
