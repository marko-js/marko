import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// A body the flush creates holds a `<try>` around an `<await>` the page settles, whose server
// copy rejects in that flush: the page shows no `@catch`, so the patch rejects and the URL loads.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  skip_fresh_render: true,
  steps: () => [
    {
      show: false,
      label: "a",
      promise: Promise.resolve("a"),
      inner: Promise.resolve("i"),
    },
    wait,
    navigate(rejects),
    wait,
  ],
};

function rejects() {
  return {
    show: true,
    label: "b",
    promise: Promise.resolve("SECRET_b"),
    inner: Promise.reject(new Error("server copy")),
  };
}
