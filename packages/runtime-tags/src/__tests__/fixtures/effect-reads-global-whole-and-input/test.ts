import type { TestConfig } from "../../main.test";

const page = (page: string, user: string) => ({
  page,
  $global: { user, serializedGlobals: ["user"] },
});

// The script reads all of `$global` and input: a later `$global` alone leaves
// it as it was, and a later input re-runs it with the one it rendered with.
export const config: TestConfig = {
  equivalent: false,
  steps: [page("a", "x"), page("a", "y"), page("b", "y")],
};
