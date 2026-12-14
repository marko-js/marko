import type { TestConfig } from "../../main.test";

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// A child a `@catch` renders reads its error's message, the page's state and a param: later
// patches, throwing another error or not, keep the first message as count and label update.
export const config: TestConfig = {
  patches: true,
  steps: [
    { fail: false, msg: "a", label: "L1" },
    { fail: true, msg: "b", label: "L2" },
    click,
    { fail: true, msg: "c", label: "L3" },
    click,
    { fail: false, msg: "d", label: "L4" },
  ],
};
