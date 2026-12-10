import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// An `<await>` body a patch creates in a body the document still streams gives a `<style>`
// tag with an interpolation the page's nonce before it connects.
const step = (ids: string[], n: number) => ({
  items: ids.map((id) => ({ id, promise: resolveAfter(id + n, 2) })),
  tint: "c" + n,
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    step(["a"], 0),
    watchNonces,
    step(["a", "b"], 1),
    wait,
    flush,
    connectedWithNonce("doc", /~\*\{/, 2),
  ],
};
