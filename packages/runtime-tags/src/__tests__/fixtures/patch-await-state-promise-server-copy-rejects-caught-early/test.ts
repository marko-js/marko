import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// The first try keeps its client error when the server copy rejects.
// The second try catches the server rejection directly.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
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
