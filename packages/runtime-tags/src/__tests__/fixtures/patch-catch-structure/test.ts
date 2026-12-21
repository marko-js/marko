import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// Server-selected structure inside a `@catch`: the patch creating the catch
// creates it from its shell and writes its hole.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [
    { promise: Promise.resolve(), detail: "a" },
    { promise: Promise.resolve(), detail: "b" },
    click,
    navigate(() => ({ promise: Promise.reject(new Error("x")), detail: "c" })),
  ],
};
