import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A native tag's `content` input the document rendered resumes unsubscribed from the
// server values it reads: a patch keeping it still writes them.
export const config: TestConfig = {
  patches: true,
  steps: [
    { card: false, label: "a", tags: ["x"] },
    { card: false, label: "b", tags: ["x"] },
    click,
    { card: false, label: "c", tags: ["x"] },
    { card: false, label: "c", tags: ["y", "x"] },
  ],
};
