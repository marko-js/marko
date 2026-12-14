import type { TestConfig } from "../../main.test";

const page = (theme: string) => ({
  $global: { theme, serializedGlobals: ["theme"] },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    page("light"),
    page("dark"),
    (document: Document) => document.querySelector("button")!.click(),
    page("light"),
  ],
};
