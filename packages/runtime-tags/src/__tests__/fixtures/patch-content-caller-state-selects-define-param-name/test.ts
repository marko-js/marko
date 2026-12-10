import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// A `<define>` param named as the child's own selects where it renders the content, which
// the server picks, while state goes to the child's param: a patch creates the content.
export const config: TestConfig = {
  patches: true,
  steps: [
    { title: "a" },
    { title: "b", open: true },
    toggle,
    { title: "c", open: false },
    { title: "d", open: true },
  ],
};
