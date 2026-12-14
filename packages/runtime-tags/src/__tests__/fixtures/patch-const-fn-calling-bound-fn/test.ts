import type { TestConfig } from "../../main.test";

// A function calling a bound function it reads, shown and logged as new or not: a value that one
// reads (`w`) makes it anew, and so the function reading it; a value it is only chosen by (`k`) makes
// neither anew (main makes both anew; identity isn't compared with its client render).
export const config: TestConfig = {
  patches: true,
  steps: [
    { k: 1, w: 1, on: true, x: 1 },
    { k: 1, w: 2, on: true, x: 1 },
    { k: 2, w: 2, on: true, x: 1 },
  ],
};
