import type { TestConfig } from "../../main.test";

// A child renders its caller's content in a `<define>` body its own `<if>` calls: a
// patch creating that branch ships the content's shell.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }],
};
