import type { TestConfig } from "../../main.test";

const nth =
  (sel: string, i = 0) =>
  (d: Document) =>
    (d.querySelectorAll(sel)[i] as HTMLElement).click();

// A created child passes a function wrapping a module function to a `<define>`,
// which calls it on the caller's state.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, open: true },
    { show: true, open: true },
    nth(".l"),
    { show: true, open: true },
    nth(".l"),
  ],
};
