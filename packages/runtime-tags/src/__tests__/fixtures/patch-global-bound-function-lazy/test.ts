import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

const page = (theme: string, name: string) => ({
  $global: { user: { theme, name }, serializedGlobals: ["user"] },
});

// The first flush changes the theme. The function registers when its lazy
// module loads for the await body's later flush in the same response.
export const config: TestConfig = {
  patches: true,
  steps: [
    { ...page("light", "a"), pending: "done" },
    navigate(() => ({
      ...page("dark", "a"),
      pending: resolveAfter("done", 10),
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
