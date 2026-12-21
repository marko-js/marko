import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a", show: false, pending: "done" },
    navigate(
      () => ({ label: "b", show: true, pending: resolveAfter("done") }),
      () => "supersede",
    ),
    navigate(() => ({ label: "c", show: true, pending: resolveAfter("done") })),
    wait,
    { label: "c", show: true, pending: "done" },
    { label: "d", show: true, pending: "done" },
  ],
};
