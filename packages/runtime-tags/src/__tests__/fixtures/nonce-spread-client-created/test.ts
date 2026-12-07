import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// A `<script>` and a `<style>` whose spread reads the page's input, in a branch the client
// creates, take the page's nonce before the branch connects.
export const config: TestConfig = {
  steps: [
    {
      attrs: { "data-x": "x" },
      $global: { cspNonce: "doc", serializedGlobals: { cspNonce: true } },
    },
    watchNonces,
    show,
    connectedWithNonce("doc", /fromSpread|color/, 2),
  ],
};

function show(document: Document) {
  document.querySelector("button")!.click();
}
