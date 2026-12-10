import type { TestConfig } from "../../main.test";

const page = (brand: string, label: string) => ({
  label,
  $global: { brand, serializedGlobals: ["brand"] },
});

// A `$global` read's `<const>` joined with a server value: a patch changing both renders the
// join once, after the `<const>` changes.
export const config: TestConfig = {
  patches: true,
  // A client render keeps the `$global` it mounted with.
  skip_csr: true,
  steps: [page("a", "1"), page("b", "2"), page("c", "2"), page("d", "3")],
};
