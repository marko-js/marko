import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter, wait } from "../../utils/resolve";

// The client's own promise rejected, so its `<try>` shows its `@catch`, the page's: the
// try's body, which went out pending first, and the server's copy rejecting are both left.
export const config: TestConfig = {
  patches: true,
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
