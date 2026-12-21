import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

// The frame hands its content to a tag it cannot know, which keeps it.
export const config: TestConfig = {
  patches: true,
  steps: [{ note: "a" }, { note: "b" }, toggle, { note: "c" }],
};
