import type { TestConfig } from "../../main.test";

const click = (selector: string) => (document: Document) => {
  for (const button of document.querySelectorAll<HTMLButtonElement>(selector)) {
    button.click();
  }
};

// The call passes the selecting param its own input, which one caller fills with
// client state and the other from the server: a patch creates the second's content.
export const config: TestConfig = {
  patches: true,
  steps: [
    {},
    { error: "a" },
    click(".toggle"),
    click(".mark"),
    { error: undefined },
    { error: "b" },
    click(".mark"),
  ],
};
