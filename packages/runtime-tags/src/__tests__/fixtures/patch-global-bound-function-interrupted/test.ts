import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

const page = (theme: string, name: string) => ({
  $global: { user: { theme, name }, serializedGlobals: ["user"] },
});

// The first navigation updates the globals. Only the second reaches the body.
export const config: TestConfig = {
  patches: true,
  steps: [
    { ...page("light", "a"), pending: "done" },
    navigate(
      () => ({ ...page("dark", "a"), pending: resolveAfter("done", 10) }),
      () => "supersede",
    ),
    navigate(() => ({
      // This patch sends only the locale. The body still needs the theme
      // from the navigation it replaced.
      $global: {
        user: { theme: "dark", name: "b" },
        locale: "en",
        serializedGlobals: ["locale"],
      },
      pending: resolveAfter("done", 20),
    })),
    wait,
    named(function checkTheme(document: Document) {
      assert.equal(document.querySelector("b")?.className, "dark");
    }),
    { ...page("dark", "b"), pending: "done" },
    (document: Document) => document.querySelector("button")!.click(),
    { ...page("light", "b"), pending: "done" },
  ],
};
