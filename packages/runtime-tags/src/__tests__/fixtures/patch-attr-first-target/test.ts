import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    { title: "first", value: "one", other: "A" },
    { title: "next", value: "two", other: "B" },
    {},
  ],
};
