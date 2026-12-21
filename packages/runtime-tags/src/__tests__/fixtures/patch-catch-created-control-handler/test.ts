import type { TestConfig } from "../../main.test";

const type = (document: Document) => {
  const input = document.querySelector("input")!;
  input.value = "typed";
  input.dispatchEvent(new document.defaultView!.Event("input"));
};

// A control in a `@catch` reading its error, reading none of it itself, binds
// its handler in the setup of the catch a patch creates, with no bind entry.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [{ fail: false, label: "a" }, { fail: true, label: "b" }, type],
};
