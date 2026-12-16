import type { TestConfig } from "../../main.test";
import { flushRAF } from "../../utils/resolve";

export const config: TestConfig = {
  steps: [{}, type, reset, flushRAF],
};

function type(document: Document) {
  const input = document.querySelector<HTMLInputElement>("[name=note]")!;
  input.value = "edited";
  input.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}

function reset(document: Document) {
  // jsdom does not let a control hide these, as browsers do.
  const form = document.forms[0];
  for (const name of ["elements", "length"])
    Object.defineProperty(form, name, {
      value: document.querySelector(`[name=${name}]`),
      configurable: true,
    });
  document.querySelector("button")!.click();
}
