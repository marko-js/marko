import type { TestConfig } from "../../main.test";

// A patch fills a dynamic tag's variable ahead of the setup wiring the created child it
// feeds: the child returns first, and its call's tag variable still takes the value.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, which: true, a: "a" },
    { show: true, which: true, a: "b" },
    { show: true, which: false, a: "c" },
    { show: false, which: false, a: "d" },
    { show: true, which: false, a: "e" },
  ],
};
