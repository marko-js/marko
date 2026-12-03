import type { TestConfig } from "../../main.test";

// A `<define>` body renders the content its template is handed, with its own
// param as an attribute.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ y: "y" }, { y: "y" }, { y: "z" }],
};
