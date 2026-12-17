import type { TestConfig } from "../../main.test";
import { flush, flushRAF, named, wait } from "../../utils/resolve";

// Start both loads just before the final server flush.
export const config: TestConfig = {
  steps: [
    {},
    flushRAF,
    flush,
    wait,
    click,
    named(assertButtonsResumed),
    named(assertInvalidInputReverted),
  ],
  skip_csr: true,
  delay_load: ["child", "fail"],
};

function click(document: Document) {
  for (const button of document.querySelectorAll("button")) button.click();
}

function assertButtonsResumed(document: Document) {
  const buttons = document.querySelectorAll("button");
  if (
    buttons.length !== 2 ||
    Array.from(buttons).some((button) => !button.textContent?.endsWith("1"))
  )
    throw new Error("Inert streamed content");
}

function assertInvalidInputReverted(document: Document) {
  for (const input of document.querySelectorAll("input")) {
    input.value = "invalid";
    input.dispatchEvent(
      new document.defaultView!.Event("input", { bubbles: true }),
    );
    if (input.value !== "ok")
      throw new Error("Lost default value: " + input.value);
  }
}
