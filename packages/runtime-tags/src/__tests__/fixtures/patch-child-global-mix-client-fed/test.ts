import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};
const shows = (text: string) =>
  named(function assertParagraphText(document: Document) {
    assert.equal(document.querySelector("p")!.textContent, text);
  });

const globals = (flag: string, mark: string) => ({
  $global: { flag, mark, serializedGlobals: ["flag", "mark"] },
});

// A global can change before the first edit subscribes the child's text.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: [
    globals("1", "x"),
    globals("1", "w"),
    shows("01w"),
    click,
    shows("11w"),
    globals("1", "y"),
    shows("11y"),
    globals("2", "z"),
    shows("12z"),
  ],
};
