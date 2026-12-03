import type { TestConfig } from "../../main.test";

const brand = (brand: string) => ({
  $global: { brand, serializedGlobals: ["brand"] },
});

// A button and a script read `$global`, which the resumed page holds without
// `serializedGlobals`; a later input's `$global` leaves both as they were.
export const config: TestConfig = {
  equivalent: false,
  steps: [brand("a"), brand("b")],
};
