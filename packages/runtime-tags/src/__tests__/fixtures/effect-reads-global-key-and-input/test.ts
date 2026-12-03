import type { TestConfig } from "../../main.test";

const page = (page: string, name: string) => ({
  page,
  $global: { user: { name }, serializedGlobals: ["user"] },
});

// The script reads a `$global` key and input: a later input re-runs it with the
// `$global` it rendered with, and a later `$global` alone leaves it as it was.
export const config: TestConfig = {
  equivalent: false,
  steps: [page("a", "x"), page("b", "x"), page("b", "y")],
};
