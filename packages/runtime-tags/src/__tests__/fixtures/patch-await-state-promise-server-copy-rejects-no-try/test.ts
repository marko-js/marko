import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter, wait } from "../../utils/resolve";

// The client's promise settled; the server's copy rejects with no `<try>` to catch it, so
// the patch fails and the router loads the document.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // The client keeps its own promise, which a fresh render of the input lacks.
  skip_fresh_render: true,
  steps: () => [
    { promise: Promise.resolve("a"), label: "a" },
    wait,
    navigate(() => ({
      promise: rejectAfter(new Error("server copy")),
      label: "b",
    })),
    wait,
  ],
};
