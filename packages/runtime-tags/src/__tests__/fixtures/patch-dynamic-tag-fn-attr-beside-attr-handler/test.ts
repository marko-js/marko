import type { TestConfig } from "../../main.test";

const hold = (document: Document) => {
  for (const button of document.querySelectorAll<HTMLButtonElement>(".hold")) {
    button.click();
  }
};
const cmp = (document: Document) => {
  for (const button of document.querySelectorAll<HTMLButtonElement>(".cmp")) {
    button.click();
  }
};

// A method a dynamic tag takes beside a `y` it never reads, which one handler stores and another
// calls, logging whether it is the stored one: a patch makes it anew on `x`, which it reads, and keeps
// it on `y` (main makes it anew; identity isn't compared with its client render).
export const config: TestConfig = {
  patches: true,
  steps: [
    { x: 1, y: 1, show: true },
    hold,
    cmp,
    { x: 1, y: 2, show: true },
    cmp,
    hold,
    { x: 2, y: 2, show: true },
    cmp,
    hold,
    { x: 2, y: 2, show: true },
    cmp,
  ],
};
