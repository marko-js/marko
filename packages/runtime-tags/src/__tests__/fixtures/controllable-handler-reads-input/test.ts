import type { TestConfig } from "../../main.test";

const type = (document: Document) => {
  const el = document.querySelector("input")!;
  el.value = "x";
  el.dispatchEvent(new document.defaultView!.Event("input", { bubbles: true }));
};
const click = (document: Document) => document.querySelector("button")!.click();

// An `<input>`'s inline change handler reads input, beside an `<if>` on state
// that reads input too.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ label: "a" }, type, { label: "b" }, click, { label: "c" }, type],
};
