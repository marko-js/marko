import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// The client's promise settled; the server's copy of it rejects, and the body
// has no server hole.
export const config: TestConfig = {
  equivalent: false,
  // The client's `<let>` keeps its own promise: the second input's goes unread.
  unhandled_rejections: { "debug csr": ["Error: server copy"] },
  steps: () => [
    { label: "a", promise: resolveAfter("a") },
    wait,
    navigate(() => ({
      label: "b",
      promise: Promise.reject(new Error("server copy")),
    })),
    wait,
  ],
};
