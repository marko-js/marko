import type { TestConfig } from "../../main.test";

// The document rendered the `@catch` (a sync throw): a patch throwing again
// keeps it, and so does one rendering the body.
export const config: TestConfig = {
  patches: true,
  // A caught `<try>` keeps its `@catch`, which a fresh render of a later
  // input lacks.
  skip_fresh_render: true,
  steps: [
    { message: "x", boom: true },
    { message: "y", boom: true },
    { message: "ok" },
  ],
};
