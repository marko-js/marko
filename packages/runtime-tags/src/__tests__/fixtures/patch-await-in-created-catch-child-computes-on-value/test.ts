import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

const value = (name: string) =>
  Promise.resolve({ ok: true, name, items: ["i"] });

// The page's promise in an `<await>` inside a `@catch` the patch creates: the server
// settles it, and a known child computes on its value there.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [
    { promise: value("a"), label: "L" },
    wait,
    { promise: value("b"), label: "M", fail: true },
    wait,
  ],
};
