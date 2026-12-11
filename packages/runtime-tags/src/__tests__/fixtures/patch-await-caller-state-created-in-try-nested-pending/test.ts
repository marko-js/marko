import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

// A body the flush creates settles with a client value that is no promise and holds an
// `<await>` of a pending client promise: the `@placeholder` stays up from the gap on.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, label: "a", value: "a" },
    wait,
    clickOpen,
    wait,
    named(watchPlaceholder),
    navigate(slowCopy),
    wait,
    named(placeholderStayed),
    clickSettle,
    wait,
  ],
};

function slowCopy() {
  return { show: true, label: "b", value: resolveAfter("SECRET_server") };
}

// Whether each document's `@placeholder` was taken down after it showed.
const dropped = new WeakSet<Document>();
function watchPlaceholder(document: Document) {
  new document.defaultView!.MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.removedNodes) {
        if ((node as Element).localName === "em") dropped.add(document);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
}

function placeholderStayed(document: Document) {
  assert.equal(document.querySelector("em")?.textContent, "loading");
  assert.equal(dropped.has(document), false);
}

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
