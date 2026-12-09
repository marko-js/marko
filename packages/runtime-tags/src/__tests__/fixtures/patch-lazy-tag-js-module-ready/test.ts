import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A lazy tag of a template the page reaches only through a JS module has no load the entry
// registers: a flush naming it applies by the page's own readiness for it.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: true, label: "a" },
    wait,
    click(".lazy"),
    { show: true, label: "b" },
    wait,
    click(".lazy"),
  ],
};

function click(selector: string) {
  return (document: Document) => {
    document.querySelector<HTMLButtonElement>(selector)!.click();
  };
}
