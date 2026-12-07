import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// A `<script>` and a `<style>` in a `@catch` a client error shows take the page's nonce
// before the `@catch` connects.
export const config: TestConfig = {
  steps: [
    { $global: { cspNonce: "doc", serializedGlobals: { cspNonce: true } } },
    watchNonces,
    show,
    connectedWithNonce("doc", /fromCatch|color/, 2),
  ],
};

function show(document: Document) {
  document.querySelector("button")!.click();
}
