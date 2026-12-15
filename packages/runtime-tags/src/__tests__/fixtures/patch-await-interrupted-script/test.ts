import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// The first flush writes the new label. Only the next navigation reaches the body.
export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a", pending: "done" },
    navigate(
      () => ({ label: "b", pending: resolveAfter("done", 10) }),
      () => "supersede",
    ),
    navigate(() => ({ label: "b", pending: resolveAfter("done", 20) })),
    wait,
    { label: "b", pending: "done" },
    { label: "c", pending: "done" },
  ],
};
