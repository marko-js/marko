import type { TestConfig } from "../../main.test";
import { flush, named, wait } from "../../utils/resolve";

// The lazy tag's module script streams in the body's reorder, which leaves the
// document while the body's `<await>` is pending; the script still loads.
export const config: TestConfig = {
  equivalent: false,
  steps: [{}, flush, wait, click, named(assertInvalidInputReverted)],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}

function assertInvalidInputReverted(document: Document) {
  const input = document.querySelector("input")!;
  input.value = "invalid";
  input.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
  if (input.value !== "ok")
    throw new Error("Lost default value: " + input.value);
}
