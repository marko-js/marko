import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// A `<style>` whose spread is known at setup, in a branch the client creates, connects with
// the page's nonce, or with the spread's own: the spread itself sets it in setup.
export const config: TestConfig = {
  steps: [
    { $global: { cspNonce: "doc", serializedGlobals: { cspNonce: true } } },
    watchNonces,
    show,
    connectedWithNonce("doc", /olive/, 1),
    connectedWithNonce("own", /navy/, 1),
  ],
};

function show(document: Document) {
  document.querySelector("button")!.click();
}
