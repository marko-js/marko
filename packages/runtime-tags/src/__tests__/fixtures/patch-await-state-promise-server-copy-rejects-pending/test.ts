import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter, wait } from "../../utils/resolve";

// The client's own promise is pending; the server's copy rejects, leaving nothing for the
// body the client renders once its promise settles, so the page, which shows no `@catch`,
// rejects the try's and the URL loads as a document.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug logs the rejection's reason, which optimize cannot.
  skip_parity: true,
  // The client keeps its own promise, which a fresh render of the input lacks.
  skip_fresh_render: true,
  steps: () => [
    { promise: Promise.resolve("a"), label: "a" },
    wait,
    click,
    wait,
    navigate(() => ({
      promise: rejectAfter(new Error("server copy")),
      label: "b",
    })),
    wait,
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
