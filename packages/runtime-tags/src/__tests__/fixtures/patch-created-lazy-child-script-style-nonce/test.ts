import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// A lazy child a patch creates gives the `<script>` and `<style>` at its root the page's
// nonce before they connect, with the nonce feature outside the page's chunk.
const step = (show: boolean, n: number) => ({
  show,
  label: "l" + n,
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    step(false, 0),
    watchNonces,
    step(true, 1),
    wait,
    connectedWithNonce("doc", /fromLazy = 1|color/, 2),
    step(false, 2),
    step(true, 3),
    wait,
    connectedWithNonce("doc", /fromLazy = 1|color/, 2),
  ],
};
