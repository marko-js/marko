import type { TestConfig } from "../../main.test";
// The script calls a function of input: it runs again only when a later input
// changes the title.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ title: "a" }, { title: "b" }, { title: "b" }],
};
