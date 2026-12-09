import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter, wait } from "../../utils/resolve";

// A `@catch` a patch creates, reading the error: the server's copy of the promise the page
// settles rejects into it, whose `@catch` a page showing the body would not show, so it
// rejects the patch and the URL loads.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // The client keeps its own promise, which a fresh render of the input lacks.
  skip_fresh_render: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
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
