import type { TestConfig } from "../../main.test";

// A `@catch` the document rendered reads a param beside its error: a later failure
// replaces the message and a success restores the body.
export const config: TestConfig = {
  patches: true,
  steps: [
    { error: new Error("SHOWN_one"), label: "a" },
    { error: new Error("SHOWN_two"), label: "b" },
    { label: "c" },
  ],
};
