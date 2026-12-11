import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// As `…-created-try-copy-rejects`, with the client's value a plain one: the body sets up in the
// flush that creates it, where its held patch fails the response, so the page loads the document.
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
      promise: "a",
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
    promise: "SECRET_b",
    inner: Promise.reject(new Error("server copy")),
  };
}
