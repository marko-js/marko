import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` of state in an `<if>` that input shows, whose body reads input.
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
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLElement>("button.open")!.click();
}
