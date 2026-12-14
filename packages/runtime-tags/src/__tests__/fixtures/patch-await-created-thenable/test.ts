import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// The client's thenable returns nothing from then. Its value still joins the
// label the server sends. The field mounts only once it is on the page.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve(0) },
    clickOpen,
    wait,
    navigate(() => ({ show: true, label: "b", promise: resolveAfter(0) })),
    wait,
    clickSettle,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
