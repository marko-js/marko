import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

const clickAll = (document: Document) => {
  for (const button of document.querySelectorAll("button")) button.click();
};

// Input makes the `<try>` throw, and the client renders a `@catch` whose
// `<define>` bodies hold state, a child and a lazy child.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { label: "a" },
    { error: new Error("SHOWN_x"), label: "b" },
    wait,
    clickAll,
  ],
};
