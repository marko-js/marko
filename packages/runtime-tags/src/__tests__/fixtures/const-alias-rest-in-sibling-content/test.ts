import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  for (const button of document.querySelectorAll("button")) button.click();
};

export const config: TestConfig = {
  steps: [
    {
      users: [
        { id: "a", name: "Ann", title: "Author" },
        { id: "b", name: "Bob", title: "Baker" },
      ],
    },
    toggle,
    toggle,
  ],
};
