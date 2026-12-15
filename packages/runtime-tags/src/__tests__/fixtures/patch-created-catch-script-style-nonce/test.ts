import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// A `@catch` a patch creates gives its `<script>` and `<style>`s the page's nonce before
// they connect, a spread one too, never the patch request's.
const step = (fail: boolean, n: number) => ({
  fail,
  attrs: { "data-x": "x" + n },
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    step(false, 0),
    watchNonces,
    step(true, 1),
    connectedWithNonce("doc", /from\w+ = 1|color/, 3),
    step(true, 2),
    connectedWithNonce("doc", /from\w+ = 1|color/, 3),
  ],
};
