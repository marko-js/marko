import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// Loop rows a patch creates give a `<style>` tag with an interpolation at a known child's
// root the page's nonce before it connects: a browser reports one that connects without it.
const step = (ids: string[], n: number) => ({
  items: ids.map((id) => ({ id })),
  tint: "c" + n,
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    step([], 0),
    watchNonces,
    step(["a"], 1),
    connectedWithNonce("doc", /~\*\{/, 1),
    step(["a", "b"], 2),
    connectedWithNonce("doc", /~\*\{/, 2),
  ],
};
