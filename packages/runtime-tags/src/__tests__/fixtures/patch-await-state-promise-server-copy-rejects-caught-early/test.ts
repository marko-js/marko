import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// The client's own promise rejected, so its `<try>` shows its `@catch`; the server's copy
// rejects before the try's body goes out, so the server's try catches too and the page
// keeps its `@catch` (as in `patch-async-document-catch-then-patch`). The second `<try>`
// awaits the same promise as the server's own, and renders its `@catch` from the patch.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  // The client keeps its own promise, which a fresh render of the input lacks.
  skip_fresh_render: true,
  steps: () => [
    { promise: Promise.resolve("a"), label: "a" },
    wait,
    click,
    wait,
    navigate(() => ({
      promise: Promise.reject(new Error("server copy")),
      label: "b",
    })),
    wait,
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}
