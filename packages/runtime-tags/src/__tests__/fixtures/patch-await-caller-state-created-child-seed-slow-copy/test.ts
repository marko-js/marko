import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// The client has the awaited value before the server sends the label.
// The child must be able to read its label as soon as the button appears.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    navigate(slowCopy, betweenFlushes),
    wait,
    clickPress,
    wait,
    clickSwap,
    wait,
  ],
};

function slowCopy() {
  return { show: true, promise: resolveAfter("SECRET_server") };
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

function clickPress(document: Document) {
  document.querySelector<HTMLButtonElement>("button.press")!.click();
}

// If the button is visible between flushes, its handler must already work.
function betweenFlushes(document: Document) {
  const button = document.querySelector<HTMLButtonElement>("button.press");
  if (button) {
    button.click();
    if (button.textContent !== "pressed:static")
      throw new Error("Uninitialized child was clickable");
    button.textContent = "press";
  }
}
