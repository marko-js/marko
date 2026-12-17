import type { TestConfig } from "../../main.test";
import { flush, named, wait } from "../../utils/resolve";

const click = (document: Document) =>
  document.querySelector<HTMLButtonElement>("button")!.click();

function assertReorderReleased(document: Document) {
  const render = (document.defaultView as any).M?._;
  if (render?.j || render?.x) throw new Error("Retained reorder callbacks");
}

// Nested tries, each with a stateful placeholder, resolving one flush apart
// after the entry ran: every placeholder mounts once and is destroyed by
// exactly its own body's arrival; state keeps flowing into what is shown.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    {},
    wait,
    flush,
    click,
    wait,
    flush,
    named(assertReorderReleased),
    click,
  ],
};
