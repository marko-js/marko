import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

const clickAll = (document: Document) => {
  for (const button of document.querySelectorAll("button")) button.click();
};

// The `<define>` bodies a patch-created `@catch` calls (with a lazy child, a
// child, their own state, or through another) keep their click handlers.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { label: "a" },
    { error: new Error("SHOWN_x"), label: "b" },
    wait,
    clickAll,
  ],
};
