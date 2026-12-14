import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// An `<await>` body a patch creates pending, behind its `@placeholder`, gives a `<style>` tag
// with an interpolation the page's nonce before it connects as it settles.
const step = (show: boolean, n: number) => ({
  show,
  promise: resolveAfter("v" + n, 1),
  tint: "c" + n,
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
    connectedWithNonce("doc", /~\*\{/, 1),
  ],
};
