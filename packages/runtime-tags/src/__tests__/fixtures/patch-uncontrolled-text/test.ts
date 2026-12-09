import type { TestConfig } from "../../main.test";

function edit(document: Document) {
  const typed = document.querySelector<HTMLInputElement>(".typed")!;
  typed.value = "typed";
  typed.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
  document.querySelector<HTMLInputElement>(".set")!.value = "set";
}

// A patch moves the defaults of text fields and a textarea, and each keeps what it shows:
// one left alone, one the user typed in and one a script set.
export const config: TestConfig = {
  patches: true,
  steps: [{ q: "a" }, edit, { q: "b" }, { q: "c" }],
};
