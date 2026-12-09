import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

const changeId = (d: Document) =>
  d.querySelector<HTMLButtonElement>("button.id")!.click();

// A child a patch creates whose `input` only a rest reads takes no seed for the whole `input`
// where the rest derives from a caller's `<let>`: the caller's client render passes it.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: false, as: "div", title: "t" },
    { on: true, as: "div", title: "t" },
    wait,
    changeId,
    { on: true, as: "span", title: "t2" },
    wait,
    changeId,
  ],
};
