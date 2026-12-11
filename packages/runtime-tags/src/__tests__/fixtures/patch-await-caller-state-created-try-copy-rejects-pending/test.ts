import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter, wait } from "../../utils/resolve";

// As `…-created-try-copy-rejects`, the copy rejecting in a later flush while the client's promise
// holds the body detached: the patch rejects, and the URL loads.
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
    clickOpen,
    wait,
    navigate(rejectsLate),
    wait,
    clickSettle,
    wait,
  ],
};

function rejectsLate() {
  return {
    show: true,
    label: "b",
    promise: Promise.resolve("SECRET_b"),
    inner: rejectAfter(new Error("server copy")),
  };
}

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

// The settle's run goes on the page's own microtask, as in a browser, not the harness's `run()`.
async function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
  await new Promise((resolve) => setTimeout(resolve, 5));
}
