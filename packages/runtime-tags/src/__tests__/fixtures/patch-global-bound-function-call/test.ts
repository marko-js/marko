import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

declare global {
  var lastTheme: string | undefined;
}

const page = (theme: string, show: boolean, pending: unknown) => ({
  show,
  pending,
  $global: { theme, serializedGlobals: ["theme"] },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    page("light", false, "done"),
    page("light", true, "done"),
    navigate(
      () => page("dark", true, resolveAfter("done", 10)),
      () => "supersede",
    ),
    // Calling through the object sees the new theme before the body does.
    (document: Document) => document.querySelector("button")!.click(),
    navigate(() => page("dark", true, resolveAfter("done", 20))),
    wait,
    named(function checkTheme(document: Document) {
      assert.equal(document.defaultView!.lastTheme, "dark");
    }),
  ],
};
