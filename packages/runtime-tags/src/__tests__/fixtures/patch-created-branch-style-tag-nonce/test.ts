import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// A branch a patch creates in a tag, again after one removes it, gives a `<style>` tag with
// an interpolation the page's nonce before it connects.
const step = (show: boolean, n: number) => ({
  show,
  tint: "c" + n,
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    step(false, 0),
    watchNonces,
    step(true, 1),
    connectedWithNonce("doc", /~\*\{/, 1),
    step(false, 2),
    step(true, 3),
    connectedWithNonce("doc", /~\*\{/, 1),
  ],
};
