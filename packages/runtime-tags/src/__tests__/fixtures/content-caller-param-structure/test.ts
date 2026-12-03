import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// The caller's state opens and closes content that child tags render in an
// `<if>`, a `<for>` and a dynamic tag.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ label: "a" }, { label: "b" }, click, { label: "c" }, click],
};
