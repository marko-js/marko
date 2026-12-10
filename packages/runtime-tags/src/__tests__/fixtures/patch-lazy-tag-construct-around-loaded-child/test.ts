import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A patch reveals a lazy tag whose own lazy child an earlier patch already loaded: its module
// registers the child's input load for an id already landed, which stays landed.
export const config: TestConfig = {
  patches: true,
  steps: [
    { inner: false, outer: false, label: "a" },
    { inner: true, outer: false, label: "a" },
    wait,
    { inner: true, outer: true, label: "a" },
    wait,
    { inner: true, outer: true, label: "b" },
    wait,
  ],
};
