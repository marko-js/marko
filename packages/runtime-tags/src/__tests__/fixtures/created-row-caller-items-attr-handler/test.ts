import type { TestConfig } from "../../main.test";
const nth =
  (sel: string, i = 0) =>
  (d: Document) =>
    (d.querySelectorAll(sel)[i] as HTMLElement).click();
// Created rows of the caller's `<let>` items render attributes with input's
// path, and a handler reads the item.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, path: "/a" },
    { show: true, path: "/a" },
    nth(".add"),
    { show: true, path: "/b" },
    nth("a", 1),
  ],
};
