import type { TestConfig } from "../../main.test";

function type(document: Document) {
  const typed = document.querySelector<HTMLInputElement>(".typed")!;
  typed.value = "typed";
  typed.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}

// A spread's new default leaves what a field shows, as a `value=` attribute's does,
// on one left alone and on one the user typed in.
export const config: TestConfig = {
  patches: true,
  steps: [{ attrs: { value: "a" } }, type, { attrs: { value: "b" } }],
};
