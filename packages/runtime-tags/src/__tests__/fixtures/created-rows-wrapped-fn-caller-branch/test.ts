import type { TestConfig } from "../../main.test";

const nth =
  (sel: string, i = 0) =>
  (d: Document) =>
    (d.querySelectorAll(sel)[i] as HTMLElement).click();

// Created rows pass a function wrapping a module function to a `<define>`,
// which calls it in an `<if>` the caller's state toggles.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, items: [1, 2] },
    { show: true, items: [1, 2] },
    nth(".l"),
    nth(".o"),
    nth(".o"),
    { show: true, items: [1, 2] },
    nth(".toggle"),
  ],
};
