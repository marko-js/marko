import type { TestConfig } from "../../main.test";

const error = (id: string) => new Error("SHOWN_message" + id);

// A `@catch` in a child the same patch creates passes on content reading the child's input:
// its subscriber resumes into an owner holding no set yet, and later patches keep it.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    { show: false },
    { show: true, error: error("1"), label: "a" },
    { show: true, error: error("2"), label: "b" },
    { show: true, label: "c" },
  ],
};
