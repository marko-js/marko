import type { TestConfig } from "../../main.test";

const page = (a: string, b: string) => ({
  $global: { a, b, serializedGlobals: ["a", "b"] },
});

// Two reads of the same two `$global` keys beside client state share one signal, so one render
// id; a patch changing either key renders both.
export const config: TestConfig = {
  patches: true,
  // A client render keeps the `$global` it mounted with.
  skip_csr: true,
  steps: [page("x", "y"), page("z", "y"), page("z", "w")],
};
