import type { TestConfig } from "../../main.test";

function type(document: Document) {
  const typed = document.querySelector<HTMLInputElement>(".typed")!;
  typed.value = "typed";
  typed.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}

// A field outside any form keeps what it shows through a patch's defaults, as one in a form does.
export const config: TestConfig = {
  patches: true,
  steps: [{ q: "a" }, type, { q: "b" }],
};
