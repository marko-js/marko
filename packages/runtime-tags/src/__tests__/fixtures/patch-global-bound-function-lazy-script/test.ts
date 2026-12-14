import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, wait } from "../../utils/resolve";

declare global {
  var themeRuns: number | undefined;
}

const page = (other: number) => ({
  other,
  $global: { theme: "light", serializedGlobals: ["theme"] },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    page(1),
    navigate(() => page(2)),
    (document: Document) => document.body.click(),
    wait,
    named(function checkRuns(document: Document) {
      assert.equal(document.defaultView!.themeRuns, 1);
    }),
  ],
};
