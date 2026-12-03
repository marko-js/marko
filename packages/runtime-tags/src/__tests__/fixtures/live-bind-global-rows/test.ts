import type { TestConfig } from "../../main.test";

// A `$global` row's `<let>` binds through a child to a number input that
// `clamp` limits to the row's quantity, then a value past it is typed.
export const config: TestConfig = {
  steps: [{ $global: { rows: [{ id: 1, qty: 3 }] } }, type],
};

function type(document: Document) {
  const input = document.querySelector("input")!;
  input.value = "9";
  input.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}
