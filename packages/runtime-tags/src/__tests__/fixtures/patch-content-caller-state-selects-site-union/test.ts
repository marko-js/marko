import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// The child passes the content to a wrapper rendering it where state the call passes selects
// and where the server selects: a patch creates it at the second site.
export const config: TestConfig = {
  patches: true,
  steps: [
    { title: "a" },
    { title: "b", x: true },
    { title: "c", x: false },
    toggle,
    { title: "d", x: true },
  ],
};
