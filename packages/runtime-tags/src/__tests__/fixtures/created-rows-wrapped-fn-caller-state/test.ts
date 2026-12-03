import type { TestConfig } from "../../main.test";

const nth =
  (sel: string, i = 0) =>
  (d: Document) =>
    (d.querySelectorAll(sel)[i] as HTMLElement).click();

// Created rows pass a function wrapping a module function to a `<define>`,
// which calls it on the caller's state.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, open: true, items: [1, 2] },
    { show: true, open: true, items: [1, 2] },
    nth(".l"),
    { show: true, open: true, items: [1, 2] },
    nth(".toggle"),
  ],
};
