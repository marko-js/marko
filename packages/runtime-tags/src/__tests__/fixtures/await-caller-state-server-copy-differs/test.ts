import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// The `<let>` keeps its initial promise when a later input passes one that
// resolves to another value.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { label: "a", promise: resolveAfter("client") },
    wait,
    { label: "b", promise: resolveAfter("SECRET_server") },
    wait,
  ],
};
