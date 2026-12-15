import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// A `@catch` a patch creates gives a `<style>` tag with an interpolation the page's nonce
// before it connects: a browser reports one that connects without it.
const step = (fail: boolean, n: number) => ({
  fail,
  tint: "c" + n,
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    step(false, 0),
    watchNonces,
    step(true, 1),
    connectedWithNonce("doc", /~\*\{/, 1),
    step(true, 2),
    connectedWithNonce("doc", /~\*\{/, 1),
  ],
};
