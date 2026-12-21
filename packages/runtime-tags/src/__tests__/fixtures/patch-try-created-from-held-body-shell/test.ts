import type { TestConfig } from "../../main.test";

// Two branches hold the same child `<try>`: the response creating the second holds
// the try's body shell and its `<await>` body's from the first, and ships neither.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    {
      a: false,
      b: false,
      $global: { label: "a", value: Promise.resolve("x") },
    },
    { a: true, b: false, $global: { label: "b", value: Promise.resolve("y") } },
    { a: true, b: true, $global: { label: "c", value: Promise.resolve("z") } },
  ],
};
