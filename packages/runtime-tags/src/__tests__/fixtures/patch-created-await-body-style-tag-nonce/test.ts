import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// An `<await>` body a patch creates gives a `<style>` tag with an interpolation the page's
// nonce before it connects.
const step = (show: boolean, n: number) => ({
  show,
  promise: Promise.resolve("v" + n),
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
    step(true, 2),
    wait,
    connectedWithNonce("doc", /~\*\{/, 1),
  ],
};
