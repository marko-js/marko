import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// A known child a patch creates gives the `<script>` and `<style>`s at its root the page's
// nonce before they connect, a spread one too, never the patch request's.
const step = (show: boolean, n: number) => ({
  show,
  attrs: { "data-x": "x" + n },
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    step(false, 0),
    watchNonces,
    step(true, 1),
    connectedWithNonce("doc", /from\w+ = 1|color/, 3),
    step(true, 2),
    connectedWithNonce("doc", /from\w+ = 1|color/, 3),
  ],
};
