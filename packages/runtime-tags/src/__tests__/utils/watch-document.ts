import assert from "node:assert/strict";

import { named } from "./resolve";

const changes = new WeakMap<Document, MutationRecord[]>();
const observers = new WeakMap<Document, MutationObserver>();

// From this step on, each change of the kinds asked for to a node in the document is
// recorded: one made before its node connects is not seen, as the node is not in it yet.
const watch = (init: MutationObserverInit) =>
  function watchDocument(document: Document) {
    const records: MutationRecord[] = [];
    const observer = new document.defaultView!.MutationObserver((list) => {
      records.push(...list);
    });
    observer.observe(document, init);
    changes.set(document, records);
    observers.get(document)?.disconnect();
    observers.set(document, observer);
  };

function seen(document: Document) {
  const records = changes.get(document)!;
  records.push(...observers.get(document)!.takeRecords());
  return records;
}

export const watchNonces = named(
  watch({ subtree: true, attributeFilter: ["nonce"] }),
);

// Each `<script>` and `<style>` whose text matches has the nonce, and none took it (or
// any other) after it connected: a browser checks the nonce as the element connects.
export const connectedWithNonce = (
  nonce: string,
  text: RegExp,
  count: number,
) =>
  named(function connectedWithNonce(document: Document) {
    assert.deepEqual(seen(document).map(describeNonce), []);
    let found = 0;
    for (const el of document.querySelectorAll("script, style")) {
      if (text.test(el.textContent!)) {
        found++;
        assert.equal(el.getAttribute("nonce"), nonce);
      }
    }
    assert.equal(found, count);
  });

function describeNonce(record: MutationRecord) {
  return `${record.target.nodeName} nonce set after it connected`;
}

export const watchText = named(
  watch({ subtree: true, characterData: true, characterDataOldValue: true }),
);

// The element has the text, and no text in it changed after it connected.
export const connectedWithText = (selector: string, text: string) =>
  named(function connectedWithText(document: Document) {
    const el = document.querySelector(selector)!;
    assert.equal(el.textContent, text);
    for (const record of seen(document)) {
      assert(
        !el.contains(record.target),
        `${selector}'s text changed from ${JSON.stringify(record.oldValue)} after it connected`,
      );
    }
  });

export const watchInserts = named(watch({ subtree: true, childList: true }));

// No node matching the selector, or holding one, entered the document.
export const neverInserted = (selector: string) =>
  named(function neverInserted(document: Document) {
    const { Element } = document.defaultView!;
    for (const record of seen(document)) {
      for (const node of record.addedNodes) {
        assert(
          !(
            node instanceof Element &&
            (node.matches(selector) || node.querySelector(selector))
          ),
          `${selector} entered the document`,
        );
      }
    }
  });
