import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// A created `<await>` whose client value is no promise holds a `<try>` around a client-settled
// `<await>` whose server copy rejects. The value renders after the landing, in the flush's own
// run, and the held `PatchCatch` 0 fails the response there, so the page loads the document.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: "a", inner: Promise.resolve("i") },
    wait,
    navigate(rejects),
    wait,
  ],
};

function rejects() {
  return {
    show: true,
    promise: "SECRET_b",
    inner: Promise.reject(new Error("server copy")),
  };
}
