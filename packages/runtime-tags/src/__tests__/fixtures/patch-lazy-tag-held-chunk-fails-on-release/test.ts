import type { TestConfig } from "../../main.test";
import { release } from "../../utils/resolve";

// A patch waits on the lazy child's chunk, which `hold_load` keeps in flight. `release` lands
// it, and the chunk links the badge's, which fails to load (deploy skew): the held patch rejects
// there, and the page loads the document, which no client render of the steps meets.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  hold_load: ["child.mjs"],
  reject_load: ["badge.mjs"],
  steps: [{ label: "a" }, { label: "b" }, release],
};
