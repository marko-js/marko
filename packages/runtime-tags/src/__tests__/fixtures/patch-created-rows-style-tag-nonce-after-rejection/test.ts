import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

declare global {
  var __STYLE_NONCE_BRANCH_MOVED__: boolean | undefined;
}

function moveBranch() {
  globalThis.__STYLE_NONCE_BRANCH_MOVED__ = true;
}
function restoreBranch() {
  globalThis.__STYLE_NONCE_BRANCH_MOVED__ = false;
}

// Rows a patch creates after a rejected one (a branch it took as unchanged moved) give a
// `<style>` tag with an interpolation the page's nonce before it connects.
const step = (ids: string[], n: number) => ({
  items: ids.map((id) => ({ id })),
  tint: "c" + n,
  $global: { cspNonce: n ? "SECRET_patch" + n : "doc" },
});

export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // The page stays, so the steps after the rejection run.
  stay_on_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  // A client render reads its own copy of the global, so it has nothing to compare.
  skip_csr: true,
  steps: () => {
    restoreBranch();
    return [
      step([], 0),
      watchNonces,
      moveBranch,
      step(["a"], 1),
      restoreBranch,
      step(["a"], 2),
      connectedWithNonce("doc", /~\*\{/, 1),
    ];
  },
};
