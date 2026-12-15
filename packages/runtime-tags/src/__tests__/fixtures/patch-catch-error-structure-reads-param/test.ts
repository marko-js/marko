import type { TestConfig } from "../../main.test";

const error = (status: number) =>
  Object.assign(new Error("SHOWN_message"), { status });

// Structure a created `@catch`'s error selects reads a param: later patches, throwing another
// error or not, keep the branch the first one selected and update the param.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    { label: "a" },
    { error: error(404), label: "b" },
    { error: error(500), label: "c" },
    { label: "d" },
  ],
};
