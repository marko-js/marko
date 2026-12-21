import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A child a patch creates whose `input` only a rest reads, spread onto a dynamic tag, takes
// no seed for the whole `input`: the rest gets its own write.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: false, as: "div", id: "a", title: "t" },
    { on: true, as: "div", id: "a", title: "t" },
    wait,
    { on: true, as: "span", id: "b", title: "t2" },
    wait,
  ],
};
