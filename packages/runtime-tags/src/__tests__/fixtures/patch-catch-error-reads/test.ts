import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const error = (id: string) =>
  new Error("SHOWN_message" + id, {
    cause: { code: "SHOWN_code" + id, dsn: "SECRET_dsn" + id },
  });

// A `@catch` reading its error: a patch ships only the members its code
// reads, never the `Error` or the rest of its `cause`.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { promise: Promise.resolve("ok") },
    navigate(() => ({
      promise: Promise.reject(error("1")),
      error: error("2"),
    })),
  ],
};
