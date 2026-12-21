import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A known child's html hole, `<style>` value and text-only body read params the caller
// passes from a `<let>`: a patch leaves them unfilled, so they keep the client's values.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, { label: "b" }, click, { label: "c" }],
};
