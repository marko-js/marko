import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// A child whose only work is a `<script>` and a `<style>` with a spread of its input, called
// in a branch the client creates: both take the page's nonce before the branch connects.
export const config: TestConfig = {
  steps: [
    {
      attrs: { "data-x": "x" },
      $global: { cspNonce: "doc", serializedGlobals: { cspNonce: true } },
    },
    watchNonces,
    show,
    connectedWithNonce("doc", /fromChild|color/, 2),
  ],
};

function show(document: Document) {
  document.querySelector("button")!.click();
}
