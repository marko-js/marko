import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// An `<await>` body a patch creates gives its `<script>` and `<style>`s the page's nonce
// before they connect, a spread one too, never the patch request's.
const step = (show: boolean, n: number) => ({
  show,
  promise: Promise.resolve("v" + n),
  attrs: { "data-x": "x" + n },
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

export const config: TestConfig = {
  patches: true,
  steps: () => [
    step(false, 0),
    wait,
    watchNonces,
    step(true, 1),
    wait,
    connectedWithNonce("doc", /from\w+ = 1|color/, 3),
    step(true, 2),
    wait,
    connectedWithNonce("doc", /from\w+ = 1|color/, 3),
  ],
};
