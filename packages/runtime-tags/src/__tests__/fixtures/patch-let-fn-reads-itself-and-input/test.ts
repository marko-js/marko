import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};

// A `<let>`'s function reads the `<let>` itself (a lazy read: its own expression computes it) and
// the input. The `<let>` keeps its first value, so main never takes a function made anew on
// `input.x`, and its bind needs nothing sent. A call reads the patched input.
export const config: TestConfig = {
  patches: true,
  // The script runs on the `<let>`'s changes alone; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [{ x: 1 }, { x: 2 }, click, { x: 3 }, click],
};
