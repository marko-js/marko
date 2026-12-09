import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

const shows = (text: string) =>
  named(function assertText(document: Document) {
    assert.equal(
      document.querySelector("em")!.textContent +
        "|" +
        document.querySelector("i")!.textContent +
        "|" +
        (document.querySelector("span")?.textContent ?? ""),
      text,
    );
  });
const step = (brand: string, unit: string, show: boolean) => ({
  $global: { brand, unit, show, serializedGlobals: ["brand", "unit", "show"] },
});

// `unit` is read beside `$global` and by a function only a changed key reads, both re-runs, and in
// a branch the key creates, which a patch renders where it fills it: a page writes `unit` only under
// unpatched structure.
export const config: TestConfig = {
  patches: true,
  steps: [
    step("p", "km", false),
    shows("pkm|p:km|"),
    step("q", "km", true),
    shows("qkm|q:km|km"),
    step("q", "mi", true),
    shows("qmi|q:mi|mi"),
    step("r", "mi", false),
    shows("rmi|r:mi|"),
  ],
};
