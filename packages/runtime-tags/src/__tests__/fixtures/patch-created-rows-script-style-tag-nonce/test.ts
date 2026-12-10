import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// Loop rows a patch creates give a `<script>`, a `<style>` tag with an interpolation and a
// `<style>` the page's nonce before they connect, the tag its rule too, from one shell.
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
    connectedWithNonce("doc", /from\w+ = 1|color|~\*\{/, 3),
    step(["a", "b"], 2),
    connectedWithNonce("doc", /from\w+ = 1|color|~\*\{/, 6),
  ],
};
