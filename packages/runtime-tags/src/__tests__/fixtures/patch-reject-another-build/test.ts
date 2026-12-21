import type { TestConfig } from "../../main.test";

// Another build's patch reaches the page (a static host or a cache serves it):
// its first line names that build, so the page loads the document.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  patch_build: "b2",
  steps: [{ title: "one" }, { title: "two" }],
};
