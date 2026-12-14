import type { TestConfig } from "../../main.test";

// An `<await>` of a constant that is no promise, whose body writes nothing a patch
// changes: a patch renders its body paired at once, with nothing to await.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, { title: "b" }],
};
