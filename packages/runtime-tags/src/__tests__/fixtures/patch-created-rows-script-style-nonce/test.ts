import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// Loop rows a patch creates give their `<script>` and `<style>`s the page's nonce before
// they connect, a spread one too, never the patch request's.
const step = (ids: string[], n: number) => ({
  items: ids.map((id) => ({ id })),
  attrs: { "data-x": "x" + n },
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    step([], 0),
    watchNonces,
    step(["a"], 1),
    connectedWithNonce("doc", /from\w+ = 1|color/, 3),
    step(["a", "b"], 2),
    connectedWithNonce("doc", /from\w+ = 1|color/, 6),
  ],
};
