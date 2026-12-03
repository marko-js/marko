import type { TestConfig } from "../../main.test";

// The client renders a `@catch` with effects in an `<if>`, a loop and content,
// then later inputs update and remove it.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { msg: "a", show: true, items: [1], v: 1 },
    { fail: true, msg: "b", show: true, items: [1], v: 1 },
    { fail: true, msg: "c", show: true, items: [1, 2], v: 2 },
    { msg: "d", show: true, items: [1], v: 3 },
  ],
};
