import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// The client's promise settled; the server's copy rejects into the `<try>`, whose `@catch`
// a page showing the body would not show, so it rejects the patch and the URL loads.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  // The client keeps its own promise, which a fresh render of the input lacks.
  skip_fresh_render: true,
  steps: () => [
    { label: "a", promise: resolveAfter("a") },
    wait,
    navigate(() => ({
      label: "b",
      promise: Promise.reject(new Error("server copy")),
    })),
    wait,
  ],
};
