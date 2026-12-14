import type { TestConfig } from "../../main.test";

const click = (selector: string) => (document: Document) => {
  for (const el of document.querySelectorAll<HTMLElement>(selector)) el.click();
};

// A page the entry switches in renders a wrapper whose `<body>` shows only standalone,
// which flags the page: its root `<let>` still seeds the scope the patch creates.
export const config: TestConfig = {
  patches: true,
  steps: [
    { page: 0, label: "a", start: 1 },
    { page: 1, label: "b", start: 2 },
    click(".x"),
    { page: 1, label: "c", start: 3 },
    { page: 0, label: "d", start: 4 },
    { page: 1, label: "e", start: 5 },
    click(".x"),
  ],
};
