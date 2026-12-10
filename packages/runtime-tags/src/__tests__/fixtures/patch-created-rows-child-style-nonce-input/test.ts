import type { TestConfig } from "../../main.test";
import { connectedWithNonce, watchNonces } from "../../utils/watch-document";

// A known child's `<html-style nonce=input.nonce>` in loop rows a patch creates has its
// nonce before it connects, beside a row it keeps: a browser checks it as it connects.
const step = (ids: string[]) => ({
  items: ids.map((id) => ({ id })),
  $global: { cspNonce: "doc" },
});

export const config: TestConfig = {
  patches: true,
  steps: [
    step([]),
    watchNonces,
    step(["a"]),
    connectedWithNonce("doc", /\.late /, 1),
    step(["b", "a"]),
    connectedWithNonce("doc", /\.late /, 2),
  ],
};
