import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};

const lang = (expected: string) =>
  named(function htmlLang(document: Document) {
    assert.equal(document.documentElement.getAttribute("lang"), expected);
  });

// A page navigating between languages: each patch writes `<html lang>` on the
// element its document resumes from its scope (`document.documentElement`), and
// keeps the count.
export const config: TestConfig = {
  patches: true,
  // A full document renders on the server only.
  skip_csr: true,
  steps: [
    { lang: "en", title: "Hello" },
    click,
    { lang: "fr", title: "Bonjour" },
    lang("fr"),
    click,
    { lang: "fr", title: "Salut" },
    lang("fr"),
    { lang: "en", title: "Hello" },
    lang("en"),
  ],
};
