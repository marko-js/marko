import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// A `<script>` and a `<style>` in a `<try>` body, in a branch the client creates, take the
// page's nonce before the branch connects.
export const config: TestConfig = {
  steps: [
    { $global: { cspNonce: "doc", serializedGlobals: { cspNonce: true } } },
    watchNonces,
    show,
    connectedWithNonce("doc", /fromTry|color/, 2),
  ],
};

function show(document: Document) {
  document.querySelector("button")!.click();
}
