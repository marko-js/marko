import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

const click = (selector: string) => (document: Document) => {
  for (const el of document.querySelectorAll<HTMLElement>(selector)) el.click();
};

// As patch-created-page-standalone-body-wrapper, with each page loaded as Marko Run
// loads it (`load: "render"`).
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { page: 0, label: "a", start: 1 },
    wait,
    { page: 1, label: "b", start: 2 },
    wait,
    click(".x"),
    { page: 1, label: "c", start: 3 },
    { page: 0, label: "d", start: 4 },
    wait,
    { page: 1, label: "e", start: 5 },
    wait,
    click(".x"),
  ],
};
