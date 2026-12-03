import type { TestConfig } from "../../main.test";

const type = (document: Document) => {
  const input = document.querySelector("input")!;
  input.value = "typed";
  input.dispatchEvent(new document.defaultView!.Event("input"));
};

// A child template's `<input>` has only a change handler, which writes the
// child's state.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ label: "a" }, { label: "b" }, type],
};
