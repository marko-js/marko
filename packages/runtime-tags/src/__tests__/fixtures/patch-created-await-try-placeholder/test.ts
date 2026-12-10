import type { TestConfig } from "../../main.test";

// A constant promise in a `<try>` of a server-chosen `<if>`: a patch creating the
// branch shows the `@placeholder` until the body settles, and one pairing it keeps
// the body, never showing the placeholder.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: true },
    { show: true },
    { show: false },
    { show: true },
    { show: true },
  ],
};
