import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate } from "../../utils/resolve";

function submit(document: Document) {
  document.querySelector("form")!.requestSubmit();
}

// The navigation has ended, a few frames after its last flush, and the `<await>`
// the action's own update started still holds it.
const stillSending = named(async function assertSending(document: Document) {
  for (let i = 5; i--;) {
    await new Promise(document.defaultView!.requestAnimationFrame);
  }
  assert.equal(document.querySelector("button")!.textContent, "sending");
});

async function settle(document: Document) {
  (document.defaultView as any).settleReceipt("ok");
  await new Promise(document.defaultView!.requestAnimationFrame);
  await new Promise(setImmediate);
}

const sent = named(function assertSent(document: Document) {
  assert.equal(document.querySelector("button")!.textContent, "send");
});

// A submit's act lasts through its navigation and through the `<await>`s its
// update renders: the receipt the action started keeps it pending past the page.
export const config: TestConfig = {
  patches: true,
  // A client render has no navigation to claim the act.
  skip_csr: true,
  // The receipt is client state no server render shows.
  skip_fresh_render: true,
  steps: [{}, navigate({}, undefined, submit), stillSending, settle, sent],
};
