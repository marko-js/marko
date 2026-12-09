import type { TestConfig } from "../../main.test";

const click = (selector: string) => (document: Document) => {
  for (const el of document.querySelectorAll<HTMLElement>(selector)) el.click();
};

// A child a patch creates holds a `<body>` in an untaken branch, which flags it a page:
// a dynamic tag at its root rendering its own `<define>` still creates that content.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, label: "a", start: 1 },
    { show: true, label: "b", start: 2 },
    click(".x"),
    { show: true, label: "c", start: 3 },
    click(".x"),
    { show: false, label: "d", start: 4 },
    { show: true, label: "e", start: 5 },
    click(".x"),
    { show: true, label: "f", start: 6 },
  ],
};
