import type { TestConfig } from "../../main.test";
import { flush, named, wait } from "../../utils/resolve";

// The later batch reads data from a body still awaiting its swap.
export const config: TestConfig = {
  steps: [
    {},
    wait,
    flush,
    wait,
    flush,
    wait,
    clickHeld,
    clickStreamed,
    named(assertInvalidInputReverted),
  ],
  equivalent: false,
};

function clickHeld(document: Document) {
  document.querySelector<HTMLButtonElement>(".held")!.click();
}

function clickStreamed(document: Document) {
  document.querySelector<HTMLButtonElement>(".streamed")!.click();
}

function assertInvalidInputReverted(document: Document) {
  const input = document.querySelector<HTMLInputElement>(".held-input")!;
  input.value = "invalid";
  input.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
  if (input.value !== "ok")
    throw new Error("Lost default value: " + input.value);
}
