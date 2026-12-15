import type { TestConfig } from "../../main.test";

// A try in a body the child renders both inside its stateful `<if>` and
// outside it; the second render throws into the catch.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { fail: false, x: "one" },
    { fail: true, x: "two" },
  ],
};
