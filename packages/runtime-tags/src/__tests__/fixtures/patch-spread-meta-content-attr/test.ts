import type { TestConfig } from "../../main.test";

// A `<meta>` renders a spread's `content` as its attribute.
export const config: TestConfig = {
  patches: true,
  steps: [
    { attrs: { name: "description", content: "a" } },
    { attrs: { name: "description", content: "b" } },
  ],
};
