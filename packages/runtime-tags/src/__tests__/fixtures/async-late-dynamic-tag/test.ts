import type { TestConfig } from "../../main.test";
import { resolveAfter } from "../../utils/resolve";

// Later inputs pass new promises to an `<await>` in a dynamic tag's body,
// which the last one swaps, and to one in content a child's `<if>` renders.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { as: "div", p: Promise.resolve("1"), q: Promise.resolve("a") },
    { as: "div", p: resolveAfter("2", 1), q: resolveAfter("b", 2) },
    { as: "section", p: resolveAfter("3", 1), q: resolveAfter("c", 2) },
  ],
};
