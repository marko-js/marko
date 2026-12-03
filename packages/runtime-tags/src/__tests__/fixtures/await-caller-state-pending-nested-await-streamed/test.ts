import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// A click leaves the `<let>`'s promise pending while later inputs pass new
// promises to the body's `<await>`, which a `<try>` with `@placeholder` holds.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { label: "a", inner: Promise.resolve("a") },
    clickOpen,
    wait,
    { label: "b", inner: Promise.resolve("b") },
    wait,
    { label: "c", inner: resolveAfter("c") },
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
