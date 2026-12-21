import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};

const html = (theme: string, page: string | null, n: number) =>
  named(function htmlAttrs(document: Document) {
    const root = document.documentElement;
    assert.equal(root.getAttribute("class"), theme);
    assert.equal(root.getAttribute("data-page"), page);
    assert.equal(root.getAttribute("data-n"), "" + n);
  });

// `<html>`'s class and data attribute follow each patch, a removed one included, and
// client state writes its own attribute on the resumed element.
export const config: TestConfig = {
  patches: true,
  // A full document renders on the server only.
  skip_csr: true,
  steps: [
    { theme: "light", page: "home" },
    click,
    { theme: "dark", page: "about" },
    html("dark", "about", 1),
    { theme: "dark" },
    html("dark", null, 1),
    click,
    { theme: "light", page: "home" },
    html("light", "home", 2),
  ],
};
