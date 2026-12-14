import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button.toggle")!.click();
};
const shows = (...texts: string[]) =>
  named(function assertTexts(document: Document) {
    assert.deepEqual(
      Array.from(document.querySelectorAll("em"), (em) => em.textContent),
      texts,
    );
  });

// A `<define>` declared at the root reads a module value beside two inputs apart, and is called
// under state: a patch changing one input reaches the other's read, which needs the value too.
export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a", other: "o" },
    { label: "b", other: "o" },
    shows("bkm", "okm"),
    { label: "b", other: "p" },
    shows("bkm", "pkm"),
    click,
    click,
    { label: "c", other: "q" },
    shows("ckm", "qkm"),
  ],
};
