import type { TestConfig } from "../../main.test";

// A live `<try>` pairs its body, so no flush ships its shell; a later response
// creating the try in a branch ships its body's shell and `<await>` body's with it.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { show: false, $global: { label: "a", value: Promise.resolve("x") } },
    { show: false, $global: { label: "b", value: Promise.resolve("y") } },
    { show: true, $global: { label: "c", value: Promise.resolve("z") } },
  ],
};
