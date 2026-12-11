import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter, wait } from "../../utils/resolve";

// A flush swaps a `<try>`'s content for its `@catch` in a body the client's promise holds
// detached, then rejects on the next `<try>`, and the URL loads.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a"), inner: Promise.resolve("i") },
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
    promise: Promise.resolve("SECRET_server"),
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
