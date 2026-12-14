import type { TestConfig } from "../../main.test";

const page = (theme: string, name: string, locale = "en") => ({
  $global: {
    user: { theme, name },
    locale,
    serializedGlobals: ["user", "locale"],
  },
});

// The theme and locale change independently. A new name changes neither.
export const config: TestConfig = {
  patches: true,
  steps: [
    page("light", "a"),
    page("light", "b"),
    (document: Document) => document.querySelector("button")!.click(),
    page("dark", "b"),
    page("dark", "c"),
    page("dark", "c", "fr"),
  ],
};
