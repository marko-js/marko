import type { TestConfig } from "../../main.test";

const page = (theme: string, value: number) => ({
  value,
  $global: { theme, serializedGlobals: ["theme"] },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    page("light", 1),
    page("dark", 1),
    page("dark", 2),
    (document: Document) => document.querySelectorAll("button")[1]!.click(),
  ],
};
